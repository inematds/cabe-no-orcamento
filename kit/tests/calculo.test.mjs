import test from 'node:test';
import assert from 'node:assert/strict';
import { simular } from '../calculo.mjs';

const exemplo = { itens: [{ valor: 600000, essencial: true }, { valor: 600000 }], margem: 10,
  guardado: 300000, meses: 24, sobra: 75000, ajustes: {}, entrada: 0, parcela: 0, parcelas: 0 };
test('soma os itens, inclui margem e arredonda o prazo para o mês seguinte', () => {
  const r = simular(exemplo);
  assert.equal(r.meta, 1320000);
  assert.equal(r.primeiraEtapa, 660000);
  assert.equal(r.poupanca, 14);
  assert.equal(r.etapa, 5);
});
test('projeta todas as parcelas e detecta o aperto após o horizonte escolhido', () => {
  const r = simular({ ...exemplo, meses: 3, guardado: 10000, parcela: 70000, parcelas: 8, ajustes: { 5: -100000 } });
  assert.equal(r.fluxo.length, 8);
  assert.equal(r.totalParcelado, 560000);
  assert.equal(r.primeiroAperto, 5);
  assert.equal(r.primeiroDeficit, 5);
});
test('separa entrada imediata, aperto e falta de caixa', () => {
  const r = simular({ ...exemplo, entrada: 400000, parcela: 98000, parcelas: 12 });
  assert.equal(r.totalParcelado, 1576000);
  assert.equal(r.primeiroAperto, 0);
  assert.equal(r.primeiroDeficit, 0);
});
test('sinaliza meta fora do horizonte e saldo suficiente hoje', () => {
  assert.equal(simular({ ...exemplo, meses: 2 }).poupanca, null);
  assert.equal(simular({ ...exemplo, guardado: 1320000 }).poupanca, 0);
});
