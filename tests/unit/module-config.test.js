import { describe, it, expect } from 'vitest';
import {
  DEFAULT_CONFIG,
  BASE_FIELDS,
  FIELD_TYPES,
  normalizeConfig,
  loadModuleConfig,
  setActiveConfig,
  getConfig,
  labelFor
} from '../../src/module-config.js';

const salesConfig = {
  moduleName: 'Ventas',
  labels: {
    entity: 'Cliente',
    entities: 'Clientes',
    document: 'Pedido de Venta',
    documents: 'Pedidos de Venta'
  },
  customFields: [
    { target: 'entity', key: 'riesgo', label: 'Riesgo', type: 'number', required: true },
    {
      target: 'document',
      key: 'metodoEnvio',
      label: 'Método de envío',
      type: 'select',
      options: ['estándar', 'exprés']
    }
  ],
  statusLifecycle: {
    statuses: ['cotización', 'pedido', 'facturado'],
    transitions: { cotización: ['pedido'], pedido: ['facturado'], facturado: [] }
  }
};

describe('Configuración del módulo', () => {
  it('usa los valores por defecto cuando no hay configuración', () => {
    const { config, errors } = normalizeConfig(null);
    expect(errors).toEqual([]);
    expect(config).toEqual(DEFAULT_CONFIG);
  });

  it('devuelve los valores por defecto también con configuración indefinida', () => {
    const { config, errors } = normalizeConfig(undefined);
    expect(errors).toEqual([]);
    expect(config.moduleName).toBe(DEFAULT_CONFIG.moduleName);
  });

  it('acepta un perfil completo de otro tipo de módulo (ventas)', () => {
    const { config, errors } = normalizeConfig(salesConfig);
    expect(errors).toEqual([]);
    expect(config.moduleName).toBe('Ventas');
    expect(config.labels.entity).toBe('Cliente');
    expect(config.customFields.length).toBe(2);
    expect(config.statusLifecycle.statuses).toEqual(['cotización', 'pedido', 'facturado']);
  });

  it('informa un nombre de módulo inválido en vez de fallar sin aviso', () => {
    const { errors } = normalizeConfig({ moduleName: '' });
    expect(errors.some((e) => e.includes('moduleName'))).toBe(true);
  });

  it('rechaza tipos de campo personalizado desconocidos', () => {
    const { errors } = normalizeConfig({
      customFields: [{ target: 'entity', key: 'x', label: 'X', type: 'floaty' }]
    });
    expect(errors.some((e) => e.includes('type'))).toBe(true);
  });

  it('rechaza claves de campo personalizado que chocan con campos base', () => {
    for (const base of BASE_FIELDS.entity) {
      const { errors } = normalizeConfig({
        customFields: [{ target: 'entity', key: base, label: 'X', type: 'text' }]
      });
      if (base === 'id') {
        // id is a base field; collision must be reported
        expect(errors.length).toBeGreaterThan(0);
        break;
      }
    }
    const { errors } = normalizeConfig({
      customFields: [{ target: 'entity', key: 'name', label: 'X', type: 'text' }]
    });
    expect(errors.some((e) => e.includes('choca con un campo base'))).toBe(true);
  });

  it('rechaza campos de selección sin opciones', () => {
    const { errors } = normalizeConfig({
      customFields: [{ target: 'document', key: 'terms', label: 'Terms', type: 'select' }]
    });
    expect(errors.some((e) => e.includes('options'))).toBe(true);
  });

  it('rechaza claves de campo personalizado duplicadas en un mismo destino', () => {
    const field = { target: 'entity', key: 'dup', label: 'Dup', type: 'text' };
    const { errors } = normalizeConfig({ customFields: [field, { ...field }] });
    expect(errors.some((e) => e.includes('más de una vez'))).toBe(true);
  });

  it('rechaza transiciones de ciclo de vida que usan estados desconocidos', () => {
    const { errors } = normalizeConfig({
      statusLifecycle: { statuses: ['a'], transitions: { a: ['ghost'] } }
    });
    expect(errors.length).toBeGreaterThan(0);
  });

  it('mantiene en su valor por defecto las etiquetas no indicadas', () => {
    const { config, errors } = normalizeConfig({ labels: { entity: 'Product' } });
    expect(errors).toEqual([]);
    expect(config.labels.entity).toBe('Product');
    expect(config.labels.documents).toBe(DEFAULT_CONFIG.labels.documents);
  });

  it('trata un ciclo de vida nulo como estado de texto libre', () => {
    const { config, errors } = normalizeConfig({ statusLifecycle: null });
    expect(errors).toEqual([]);
    expect(config.statusLifecycle).toBeNull();
  });

  it('loadModuleConfig refleja userConfig (nulo por defecto)', async () => {
    const { config, errors } = await loadModuleConfig();
    expect(errors).toEqual([]);
    expect(config.moduleName).toBe('Recursos Humanos y Planilla');
  });

  it('expone la configuración activa y las etiquetas después de setActiveConfig', () => {
    const { config } = normalizeConfig(salesConfig);
    setActiveConfig(config);
    expect(getConfig().moduleName).toBe('Ventas');
    expect(labelFor('entity')).toBe('Cliente');
    expect(labelFor('documents')).toBe('Pedidos de Venta');
    setActiveConfig(null);
    expect(labelFor('entity')).toBe('Entidad');
  });

  it('admite todos los tipos de campo declarados', () => {
    expect(FIELD_TYPES).toContain('text');
    expect(FIELD_TYPES).toContain('number');
    expect(FIELD_TYPES).toContain('date');
    expect(FIELD_TYPES).toContain('select');
  });

  describe('Tema', () => {
    it('entrega un color de acento por defecto cuando no hay tema configurado', () => {
      const { config, errors } = normalizeConfig(null);
      expect(errors).toEqual([]);
      expect(config.theme.accentColor).toBe(DEFAULT_CONFIG.theme.accentColor);
    });

    it('acepta un color de acento hexadecimal de seis dígitos', () => {
      const { config, errors } = normalizeConfig({ theme: { accentColor: '#0f62fe' } });
      expect(errors).toEqual([]);
      expect(config.theme.accentColor).toBe('#0f62fe');
    });

    it('acepta un color de acento hexadecimal de tres dígitos con contraste AA', () => {
      const { config, errors } = normalizeConfig({ theme: { accentColor: '#147' } });
      expect(errors).toEqual([]);
      expect(config.theme.accentColor).toBe('#147');
    });

    it('acepta dígitos hexadecimales en mayúsculas con contraste AA', () => {
      const { config, errors } = normalizeConfig({ theme: { accentColor: '#0F766E' } });
      expect(errors).toEqual([]);
      expect(config.theme.accentColor).toBe('#0F766E');
    });

    it('rechaza colores de acento claros sin contraste AA y mantiene el valor por defecto', () => {
      for (const bad of ['#fbbf24', '#f0b', '#FF8800']) {
        const { config, errors } = normalizeConfig({ theme: { accentColor: bad } });
        expect(errors.some((e) => e.includes('theme.accentColor'))).toBe(true);
        expect(config.theme.accentColor).toBe(DEFAULT_CONFIG.theme.accentColor);
      }
    });

    it('rechaza colores de acento no hexadecimales y mantiene el valor por defecto', () => {
      for (const bad of ['blue', '#12345', '123456', '#zzzzzz']) {
        const { config, errors } = normalizeConfig({ theme: { accentColor: bad } });
        expect(errors.some((e) => e.includes('theme.accentColor'))).toBe(true);
        expect(config.theme.accentColor).toBe(DEFAULT_CONFIG.theme.accentColor);
      }
    });

    it('rechaza un tema que no es objeto y mantiene los valores por defecto', () => {
      const { config, errors } = normalizeConfig({ theme: 'dark' });
      expect(errors.some((e) => e.includes('theme'))).toBe(true);
      expect(config.theme.accentColor).toBe(DEFAULT_CONFIG.theme.accentColor);
    });

    it('mantiene el acento por defecto cuando falta accentColor', () => {
      const { config, errors } = normalizeConfig({ theme: {} });
      expect(errors).toEqual([]);
      expect(config.theme.accentColor).toBe(DEFAULT_CONFIG.theme.accentColor);
    });
  });
});
