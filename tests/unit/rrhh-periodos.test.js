import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  ESTADOS_PERIODO,
  crearPeriodo,
  etiquetaPeriodo,
  fechasDentroDePeriodo,
  periodoAbierto,
  periodoCerrado,
  periodoId,
  parsePeriodo,
  rangoPeriodo,
  transicionPeriodoValida,
  validarPeriodo
} from '../../src/rrhh/utils/periodos.js';
import {
  PeriodoCerradoError,
  PeriodoPermisoError,
  abrirPeriodo,
  asegurarPeriodo,
  assertPeriodoAbierto,
  cerrarPeriodo,
  getPeriodo,
  isPeriodoCerrado,
  listPeriodos,
  marcarPeriodoCalculado,
  puedeEditarEnPeriodo,
  puedeGestionarPeriodo
} from '../../src/rrhh/utils/periodos-service.js';
import { clearTable } from '../../src/rrhh/storage-rrhh.js';
import { resetSeedFlag } from '../../src/rrhh/utils/parametros-service.js';

const jefatura = { role: 'jefatura', usuario: 'Jefatura RRHH' };
const analista = { role: 'analista', usuario: 'Analista RRHH' };

let store;

beforeEach(() => {
  store = new Map();
  globalThis.localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
    clear: () => store.clear()
  };
  clearTable('periodos');
  clearTable('parametros');
  clearTable('tramos_impuesto');
  resetSeedFlag();
});

afterEach(() => {
  store.clear();
});

describe('US4 - modelo del período', () => {
  it('construye e interpreta identificadores AAAA-MM', () => {
    expect(periodoId(2026, 9)).toBe('2026-09');
    expect(periodoId(2026, 13)).toBeNull();
    expect(parsePeriodo('2026-09')).toEqual({ anio: 2026, mes: 9 });
    expect(parsePeriodo('2026-13')).toBeNull();
    expect(parsePeriodo('septiembre')).toBeNull();
  });

  it('obtiene la etiqueta y el rango completo del mes', () => {
    expect(etiquetaPeriodo('2026-02')).toContain('2026');
    expect(rangoPeriodo('2026-02')).toEqual({
      fechaInicio: '2026-02-01',
      fechaFin: '2026-02-28'
    });
    expect(rangoPeriodo('2024-02').fechaFin).toBe('2024-02-29');
  });

  it('crea un período abierto normalizado', () => {
    const periodo = crearPeriodo({ anio: 2026, mes: 9 });
    expect(periodo.id).toBe('2026-09');
    expect(periodo.estado).toBe('abierto');
    expect(periodo.anio).toBe(2026);
    expect(periodo.mes).toBe(9);
    expect(periodo.cerradoPor).toBeNull();
  });

  it('valida los campos obligatorios y quién cerró el período', () => {
    expect(validarPeriodo(crearPeriodo({ id: '2026-09' })).valid).toBe(true);
    expect(validarPeriodo({ id: '2026-9' }).valid).toBe(false);
    expect(validarPeriodo({ id: '2026-09', anio: 2025 }).valid).toBe(false);
    expect(validarPeriodo({ id: '2026-09', estado: 'inventado' }).valid).toBe(false);
    const closed = validarPeriodo({ id: '2026-09', estado: 'cerrado' });
    expect(closed.valid).toBe(false);
    expect(closed.errors.join(' ')).toMatch(/cerr/i);
  });

  it('solo permite transiciones válidas del ciclo de vida', () => {
    expect(ESTADOS_PERIODO).toEqual(['abierto', 'calculado', 'cerrado']);
    expect(transicionPeriodoValida('abierto', 'calculado')).toBe(true);
    expect(transicionPeriodoValida('abierto', 'cerrado')).toBe(true);
    expect(transicionPeriodoValida('calculado', 'cerrado')).toBe(true);
    expect(transicionPeriodoValida('cerrado', 'abierto')).toBe(false);
  });

  it('informa si está abierto o cerrado y si contiene una fecha', () => {
    expect(periodoAbierto(null)).toBe(true);
    expect(periodoAbierto({ estado: 'abierto' })).toBe(true);
    expect(periodoCerrado({ estado: 'cerrado' })).toBe(true);
    expect(fechasDentroDePeriodo('2026-09', '2026-09-01', '2026-09-30')).toBe(true);
    expect(fechasDentroDePeriodo('2026-09', '2026-08-31', '2026-09-30')).toBe(false);
  });
});

describe('US4 - servicio de períodos, roles y cierre de solo lectura', () => {
  it('abre períodos y trata los inexistentes como editables', () => {
    expect(puedeEditarEnPeriodo('2026-09')).toBe(true);
    const period = asegurarPeriodo('2026-09');
    expect(period.estado).toBe('abierto');
    expect(isPeriodoCerrado('2026-09')).toBe(false);
    expect(() => assertPeriodoAbierto('2026-09')).not.toThrow();
  });

  it('solo permite a Jefatura o Administrador gestionar períodos', () => {
    expect(puedeGestionarPeriodo(jefatura)).toBe(true);
    expect(puedeGestionarPeriodo({ role: 'administrador' })).toBe(true);
    expect(puedeGestionarPeriodo(analista)).toBe(false);
    expect(() => cerrarPeriodo('2026-09', analista)).toThrow(PeriodoPermisoError);
    expect(() => abrirPeriodo('2026-09', analista)).toThrow(PeriodoPermisoError);
  });

  it('marca un período como calculado sin cerrarlo', () => {
    abrirPeriodo('2026-09', jefatura);
    const calculated = marcarPeriodoCalculado('2026-09');
    expect(calculated.estado).toBe('calculado');
    expect(isPeriodoCerrado('2026-09')).toBe(false);
  });

  it('cierra un período, registra al actor y congela los valores legales', () => {
    abrirPeriodo('2026-09', jefatura);
    const closed = cerrarPeriodo('2026-09', jefatura);

    expect(closed.estado).toBe('cerrado');
    expect(closed.cerradoPor).toBe('Jefatura RRHH');
    expect(closed.fechaCierre).toBeTruthy();
    expect(closed.ingresoMinimo).toBe(553553);
    expect(closed.valorUTM).toBe(71649);
    expect(closed.valorUF).toBe(39500);
    expect(Array.isArray(closed.parametrosCongelados)).toBe(true);
    expect(closed.parametrosCongelados.some((row) => row.codigo === 'IMM')).toBe(true);
    expect(isPeriodoCerrado('2026-09')).toBe(true);
    expect(puedeEditarEnPeriodo('2026-09')).toBe(false);
    expect(() => assertPeriodoAbierto('2026-09')).toThrow(PeriodoCerradoError);
  });

  it('mantiene un período cerrado estrictamente en solo lectura', () => {
    abrirPeriodo('2026-09', jefatura);
    cerrarPeriodo('2026-09', jefatura);

    expect(() => cerrarPeriodo('2026-09', jefatura)).toThrow(PeriodoCerradoError);
    expect(() => marcarPeriodoCalculado('2026-09')).toThrow(PeriodoCerradoError);
    expect(getPeriodo('2026-09').estado).toBe('cerrado');
    expect(listPeriodos()).toHaveLength(1);
  });
});
