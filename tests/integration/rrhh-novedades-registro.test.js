import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { addEntity } from '../../src/storage.js';
import { renderNovedadesView } from '../../src/rrhh/views/novedades.js';
import { crearNovedad, listNovedades } from '../../src/rrhh/utils/novedades-service.js';
import { asegurarPeriodo } from '../../src/rrhh/utils/periodos-service.js';
import { crearContrato } from '../../src/rrhh/utils/contratos-service.js';

let dom;
let entity;
let root;

function setValue(id, value) {
  const node = document.getElementById(id);
  node.value = value;
  node.dispatchEvent(new dom.window.Event('change', { bubbles: true }));
  return node;
}

function submit() {
  document
    .getElementById('novedad-form')
    .dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true }));
}

function seedNovedades(periodo, total = 26) {
  for (let day = 1; day <= total; day += 1) {
    const fecha = `${periodo}-${String(day).padStart(2, '0')}`;
    crearNovedad(
      {
        trabajadorEntityId: entity.entity_id,
        periodo,
        tipo: 'horas_extra',
        cantidad: 1,
        fechaInicio: fecha,
        fechaFin: fecha
      },
      { role: 'analista', usuario: 'Registrador' }
    );
  }
}

function paginationButton(label) {
  return [...document.querySelectorAll('#novedades-pagination button')].find(
    (button) => button.textContent === label
  );
}

function fillBase({
  tipo = 'horas_extra',
  cantidad = 5,
  inicio = '2026-09-01',
  fin = '2026-09-05'
}) {
  setValue('novedad-trabajador', entity.entity_id);
  setValue('novedad-periodo', '2026-09');
  setValue('novedad-tipo', tipo);
  setValue('novedad-cantidad', cantidad);
  setValue('novedad-fecha-inicio', inicio);
  setValue('novedad-fecha-fin', fin);
}

beforeEach(() => {
  dom = new JSDOM('<!DOCTYPE html><html><body><div id="root"></div></body></html>', {
    url: 'http://localhost/'
  });
  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  globalThis.localStorage = dom.window.localStorage;
  localStorage.clear();
  entity = addEntity({
    name: 'Ana Torres',
    code: 'TRAB-001',
    rut: '12.345.678-5',
    cargo: 'Analista'
  });
  asegurarPeriodo('2026-09');
  crearContrato(
    {
      entityId: entity.entity_id,
      tipoContrato: 'indefinido',
      sueldoBase: 1000000,
      jornadaHorasSemanales: 42,
      fechaInicio: '2026-01-01',
      modalidadGratificacion: 'art50'
    },
    { role: 'analista', usuario: 'Analista RRHH' }
  );
  root = document.getElementById('root');
});

afterEach(() => {
  dom.window.close();
});

describe('US3 - formulario de registro de novedades', () => {
  it('muestra los campos de registro y un aviso de privacidad sin campos clínicos', () => {
    renderNovedadesView(root, {
      doc: document,
      viewer: { role: 'analista', usuario: 'Analista RRHH' },
      initialPeriodo: '2026-09'
    });

    expect(document.getElementById('novedad-form')).not.toBeNull();
    expect(document.getElementById('novedad-trabajador')).not.toBeNull();
    expect(document.getElementById('novedad-tipo')).not.toBeNull();
    expect(document.getElementById('novedad-privacy').textContent).toMatch(/Ley 21.719/);
    expect(document.querySelector('[id*="diagnost"], [name*="diagnost"]')).toBeNull();
    expect(document.querySelector('[id*="cie"], [name*="cie"]')).toBeNull();
    expect(document.getElementById('novedades-summary')).not.toBeNull();
    expect(document.getElementById('novedades-eligibility')).not.toBeNull();
  });

  it('registra una novedad de horas extra en estado pendiente', () => {
    renderNovedadesView(root, {
      doc: document,
      viewer: { role: 'analista', usuario: 'Analista RRHH' },
      initialPeriodo: '2026-09'
    });
    fillBase({ tipo: 'horas_extra', cantidad: 5 });
    setValue('novedad-observacion', 'Apoyo en cierre de mes');
    submit();

    const rows = listNovedades({ periodo: '2026-09' });
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      trabajadorEntityId: entity.entity_id,
      periodo: '2026-09',
      tipo: 'horas_extra',
      cantidad: 5,
      estado: 'pendiente',
      registradoPor: 'Analista RRHH'
    });
    expect(document.getElementById('novedades-list').textContent).toContain('Ana Torres');
    expect(document.getElementById('novedades-list').textContent).toContain('Pendiente');

    const feedback = document.getElementById('novedad-form-errors');
    expect(feedback.hidden).toBe(false);
    expect(feedback.textContent).toMatch(/pendiente/i);
  });

  it('muestra errores junto a los campos y no guarda nada si los datos son inválidos', () => {
    renderNovedadesView(root, {
      doc: document,
      viewer: { role: 'analista' },
      initialPeriodo: '2026-09'
    });
    submit();

    const feedback = document.getElementById('novedad-form-errors');
    expect(feedback.hidden).toBe(false);
    expect(feedback.textContent).toMatch(/trabajador/i);
    expect(feedback.textContent).toMatch(/cantidad/i);
    expect(listNovedades()).toHaveLength(0);
  });

  it('rechaza fechas fuera del período seleccionado', () => {
    renderNovedadesView(root, {
      doc: document,
      viewer: { role: 'analista' },
      initialPeriodo: '2026-09'
    });
    fillBase({ inicio: '2026-08-30', fin: '2026-09-02' });
    submit();

    expect(document.getElementById('novedad-form-errors').textContent).toMatch(/per.odo/i);
    expect(listNovedades()).toHaveLength(0);
  });

  it('guarda solo tipo y días de una licencia médica y descarta el texto clínico', () => {
    renderNovedadesView(root, {
      doc: document,
      viewer: { role: 'analista' },
      initialPeriodo: '2026-09'
    });
    fillBase({ tipo: 'licencia_medica', cantidad: 3, inicio: '2026-09-07', fin: '2026-09-09' });
    expect(document.getElementById('novedad-observacion').closest('.field').hidden).toBe(true);
    setValue('novedad-observacion', 'Diagnostico CIE-10 J11 y tratamiento medico');
    submit();

    const [row] = listNovedades({ periodo: '2026-09' });
    expect(row.tipo).toBe('licencia_medica');
    expect(row.cantidad).toBe(3);
    expect(row.observacion).toBe('');
    expect(row.diagnostico).toBeUndefined();
    expect(row.codigoCie).toBeUndefined();
    expect(JSON.stringify(row)).not.toMatch(/diagnost|cie-?10|tratamiento/i);
  });

  it('pagina el listado de novedades en 25 filas y vuelve a la página 1 al cambiar de período', () => {
    asegurarPeriodo('2026-10');
    seedNovedades('2026-09');
    seedNovedades('2026-10');
    renderNovedadesView(root, {
      doc: document,
      viewer: { role: 'analista', usuario: 'Analista RRHH' },
      initialPeriodo: '2026-09'
    });

    const pagination = document.getElementById('novedades-pagination');
    expect(pagination.tagName).toBe('NAV');
    expect(pagination.getAttribute('aria-label')).toBe('Paginación de resultados');

    const status = () => pagination.querySelector('.rrhh-pagination-status').textContent;
    const rowCount = () => document.querySelectorAll('#novedades-list .rrhh-novedad-item').length;

    expect(status()).toBe('Página 1 de 2 · 26 registro(s)');
    expect(rowCount()).toBeLessThanOrEqual(25);
    expect(rowCount()).toBe(25);

    paginationButton('Siguiente').click();
    expect(status()).toBe('Página 2 de 2 · 26 registro(s)');
    expect(rowCount()).toBe(1);

    setValue('novedades-periodo', '2026-10');
    expect(status()).toBe('Página 1 de 2 · 26 registro(s)');
    expect(rowCount()).toBe(25);
  });

  it('muestra un error en el campo cuando el motivo de rechazo está vacío', () => {
    const novedad = crearNovedad(
      {
        trabajadorEntityId: entity.entity_id,
        periodo: '2026-09',
        tipo: 'horas_extra',
        cantidad: 1,
        fechaInicio: '2026-09-10',
        fechaFin: '2026-09-10'
      },
      { role: 'analista', usuario: 'Registrador' }
    );
    renderNovedadesView(root, {
      doc: document,
      viewer: { role: 'jefatura', usuario: 'Jefa RRHH', equipo: [entity.entity_id] },
      initialPeriodo: '2026-09'
    });

    const reason = document.getElementById(`motivo-rechazo-${novedad.id}`);
    expect(reason).not.toBeNull();
    document.querySelector('.rrhh-reject').click();

    const errorId = `motivo-rechazo-${novedad.id}-error`;
    const error = document.getElementById(errorId);
    expect(error).not.toBeNull();
    expect(error.textContent).toMatch(/motivo/i);
    expect(reason.getAttribute('aria-invalid')).toBe('true');
    expect(reason.getAttribute('aria-describedby')).toContain(errorId);
    expect(listNovedades({ periodo: '2026-09' })[0].estado).toBe('pendiente');
  });
});
