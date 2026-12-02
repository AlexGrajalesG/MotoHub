import { fechaAISO, unAnioDespues } from '../historialTipos';

describe('fechaAISO', () => {
  it('conserva el dia local de la noche (en Colombia toISOString daria el dia siguiente)', () => {
    expect(fechaAISO(new Date(2026, 10, 19, 20, 30))).toBe('2026-11-19');
    expect(fechaAISO(new Date(2026, 11, 31, 23, 59))).toBe('2026-12-31');
  });
});

describe('unAnioDespues', () => {
  it('sugiere el mismo dia del año siguiente, tambien de noche', () => {
    expect(fechaAISO(unAnioDespues(new Date(2026, 10, 19, 20, 30)))).toBe('2027-11-19');
    expect(fechaAISO(unAnioDespues(new Date(2026, 0, 1)))).toBe('2027-01-01');
  });

  it('un 29 de febrero pasa al 28 del año siguiente', () => {
    expect(fechaAISO(unAnioDespues(new Date(2028, 1, 29)))).toBe('2029-02-28');
  });
});
