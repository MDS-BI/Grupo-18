import { describe, it, expect } from 'vitest';
import {
  aplicarAccionNovedad,
  puedeAprobarNovedades,
  puedeEditarNovedades,
  puedeRegistrarNovedades,
  siguienteEstado,
  transicionNovedadValida,
  validarAccionNovedad
} from '../../src/rrhh/utils/novedades-aprobacion.js';

const analista = { role: 'analista', usuario: 'Analista' };
const jefatura = { role: 'jefatura', usuario: 'Jefa' };
const admin = { role: 'administrador', usuario: 'Administradora RRHH' };
const trabajador = { role: 'trabajador', usuario: 'Trabajador' };

const pendiente = {
  id: 'nov-1',
  tipo: 'horas_extra',
  cantidad: 2,
  estado: 'pendiente',
  trabajadorEntityId: 'trab-1',
  registradoPor: 'Analista'
};
const rechazada = { ...pendiente, estado: 'rechazada' };
const aprobada = { ...pendiente, estado: 'aprobada' };

describe('US3 - máquina de estados de aprobación de novedades', () => {
  it('define las transiciones pendiente, aprobada, rechazada y anulada', () => {
    expect(transicionNovedadValida('pendiente', 'aprobar')).toBe(true);
    expect(transicionNovedadValida('pendiente', 'rechazar')).toBe(true);
    expect(transicionNovedadValida('pendiente', 'anular')).toBe(true);
    expect(transicionNovedadValida('rechazada', 'reenviar')).toBe(false);
    expect(transicionNovedadValida('aprobada', 'aprobar')).toBe(false);
    expect(transicionNovedadValida('anulada', 'aprobar')).toBe(false);
    expect(siguienteEstado('pendiente', 'aprobar')).toBe('aprobada');
    expect(siguienteEstado('pendiente', 'anular')).toBe('anulada');
    expect(siguienteEstado('rechazada', 'reenviar')).toBeNull();
  });

  it('da registro y edición al Analista y aprobación a Jefatura y Administrador', () => {
    expect(puedeRegistrarNovedades(analista)).toBe(true);
    expect(puedeEditarNovedades(analista)).toBe(true);
    expect(puedeAprobarNovedades(analista)).toBe(false);
    expect(puedeRegistrarNovedades(jefatura)).toBe(true);
    expect(puedeAprobarNovedades(jefatura)).toBe(true);
    expect(puedeAprobarNovedades(admin)).toBe(true);
    expect(puedeRegistrarNovedades(trabajador)).toBe(false);
    expect(puedeAprobarNovedades(trabajador)).toBe(false);
  });

  it('rechaza la aprobación de un rol sin permiso', () => {
    const result = validarAccionNovedad(pendiente, 'aprobar', { viewer: analista });
    expect(result.valid).toBe(false);
    expect(result.errors.join(' ')).toContain('Jefatura');
  });

  it('exige motivo para rechazar', () => {
    const missing = validarAccionNovedad(pendiente, 'rechazar', { viewer: jefatura });
    expect(missing.valid).toBe(false);
    expect(missing.errors.join(' ')).toContain('motivo');

    const ok = validarAccionNovedad(pendiente, 'rechazar', {
      viewer: jefatura,
      motivo: 'Documento incompleto'
    });
    expect(ok.valid).toBe(true);
  });

  it('aplica aprobación, rechazo y anulación registrando al actor', () => {
    const approved = aplicarAccionNovedad(pendiente, 'aprobar', { viewer: jefatura });
    expect(approved.estado).toBe('aprobada');
    expect(approved.aprobadoPor).toBe('Jefa');
    expect(approved.fechaAprobacion).toBeTruthy();

    const rejected = aplicarAccionNovedad(pendiente, 'rechazar', {
      viewer: jefatura,
      motivo: 'Sin respaldo'
    });
    expect(rejected.estado).toBe('rechazada');
    expect(rejected.motivoRechazo).toBe('Sin respaldo');

    const annulled = aplicarAccionNovedad(pendiente, 'anular', {
      viewer: analista,
      motivo: 'Registro duplicado'
    });
    expect(annulled.estado).toBe('anulada');
    expect(annulled.anuladoPor).toBe('Analista');
    expect(annulled.motivoAnulacion).toBe('Registro duplicado');
  });

  it('no permite aprobar ni rechazar una novedad registrada por uno mismo', () => {
    const own = { ...pendiente, registradoPor: 'Jefa' };
    const result = validarAccionNovedad(own, 'aprobar', { viewer: jefatura });
    expect(result.valid).toBe(false);
    expect(result.errors.join(' ')).toMatch(/tú registraste/i);
  });

  it('deja fuera al administrador de las novedades que tienen jefatura directa', () => {
    const fromJefatura = {
      ...pendiente,
      registradoPor: 'Otra Jefa',
      registradoPorRol: 'jefatura',
      registradoPorId: 'trab-jefe'
    };
    const unrelatedAdmin = validarAccionNovedad(fromJefatura, 'aprobar', {
      viewer: admin,
      jefeId: 'trab-otro-jefe'
    });
    expect(unrelatedAdmin.valid).toBe(false);
    expect(unrelatedAdmin.errors.join(' ')).toMatch(/jefatura directa/i);

    const ownTeamAdmin = validarAccionNovedad(fromJefatura, 'aprobar', {
      viewer: admin,
      jefeId: 'trab-jefe'
    });
    expect(ownTeamAdmin.valid).toBe(true);
  });

  it('bloquea toda acción cuando el período está cerrado', () => {
    const closed = { periodo: { id: '2026-09', estado: 'cerrado' } };
    const approve = validarAccionNovedad(pendiente, 'aprobar', { viewer: jefatura, ...closed });
    const annul = validarAccionNovedad(pendiente, 'anular', { viewer: analista, ...closed });
    expect(approve.valid).toBe(false);
    expect(approve.errors.join(' ')).toContain('cerrado');
    expect(annul.valid).toBe(false);
    expect(annul.errors.join(' ')).toContain('cerrado');
  });

  it('rechaza transiciones y acciones inválidas', () => {
    expect(validarAccionNovedad(rechazada, 'reenviar', { viewer: analista }).valid).toBe(false);
    expect(validarAccionNovedad(aprobada, 'aprobar', { viewer: jefatura }).valid).toBe(false);
    expect(() => aplicarAccionNovedad(pendiente, 'desconocida', { viewer: jefatura })).toThrow();
  });
});
