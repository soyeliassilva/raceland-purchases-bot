import { describe, expect, it } from 'vitest';
import { parseNumber } from './dgii.js';

describe('parseNumber', () => {
  it('reads a lone comma before 3 digits as thousands, as DGII renders whole amounts', () => {
    // "Total de ITBIS" on the ConsultaTimbre page for e-NCF E310014576666, stored as 129.31
    expect(parseNumber('129,312')).toBe(129312);
    expect(parseNumber('1,234,567')).toBe(1234567);
    expect(parseNumber('1.234')).toBe(1234);
  });

  it('reads the last separator as decimal when 1 or 2 digits follow', () => {
    expect(parseNumber('129,312.00')).toBe(129312);
    expect(parseNumber('129,312.5')).toBe(129312.5);
    expect(parseNumber('1.234,56')).toBe(1234.56);
    expect(parseNumber('129,31')).toBe(129.31);
  });

  it('reads plain numbers', () => {
    expect(parseNumber('937512.00')).toBe(937512);
    expect(parseNumber(' 500 ')).toBe(500);
  });
});
