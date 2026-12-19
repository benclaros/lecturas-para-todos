import { etiquetaEstado, formatearFecha, textoCopias } from './format.js';

describe('format', () => {
  test('formatea fechas ISO y cubre valores vacíos', () => {
    expect(formatearFecha('2026-12-20')).toBe('20/12/2026');
    expect(formatearFecha('')).toBe('Sin fecha');
    expect(formatearFecha('ayer')).toBe('ayer');
  });

  test('traduce estados y arma el texto de copias', () => {
    expect(etiquetaEstado('prestado')).toBe('En préstamo');
    expect(etiquetaEstado('devuelto')).toBe('Devuelto');
    expect(textoCopias(3, 2)).toBe('3 disponibles · 2 prestadas');
    expect(textoCopias(1, 1)).toBe('1 disponible · 1 prestada');
  });
});
