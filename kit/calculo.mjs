export function simular({ itens, margem, guardado, meses, sobra, ajustes, entrada, parcela, parcelas }) {
  const custo = itens.reduce((total, item) => total + item.valor, 0);
  const prioridade = itens.filter(item => item.essencial).reduce((total, item) => total + item.valor, 0);
  const comMargem = valor => Math.round(valor * (1 + margem / 100));
  const meta = comMargem(custo);
  const primeiraEtapa = comMargem(prioridade);
  let saldo = guardado;
  let caixaParcelado = guardado - entrada;
  let poupanca = guardado >= meta ? 0 : null;
  let etapa = guardado >= primeiraEtapa && prioridade > 0 ? 0 : null;
  let primeiroAperto = entrada > guardado && parcelas > 0 ? 0 : null;
  let primeiroDeficit = primeiroAperto;
  const fluxo = [];
  for (let mes = 1; mes <= Math.max(meses, parcelas); mes++) {
    const disponivel = sobra + (ajustes[mes] ?? 0);
    const pagamento = mes <= parcelas ? parcela : 0;
    saldo += disponivel;
    caixaParcelado += disponivel - pagamento;
    if (poupanca === null && saldo >= meta) poupanca = mes;
    if (etapa === null && prioridade > 0 && saldo >= primeiraEtapa) etapa = mes;
    if (primeiroAperto === null && pagamento > disponivel && pagamento > 0) primeiroAperto = mes;
    if (primeiroDeficit === null && caixaParcelado < 0 && mes <= parcelas) primeiroDeficit = mes;
    fluxo.push({ mes, disponivel, saldo, pagamento, aposParcela: disponivel - pagamento, caixaParcelado });
  }
  return { meta, primeiraEtapa, poupanca, etapa, primeiroAperto, primeiroDeficit, fluxo,
    totalParcelado: parcelas > 0 ? entrada + parcela * parcelas : null };
}
