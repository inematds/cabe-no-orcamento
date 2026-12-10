import { simular } from './calculo.mjs';

const el = id => document.getElementById(id);
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const reais = centavos => moeda.format(centavos / 100);
const centavos = input => Math.round(Number(input.value) * 100);
const prazo = mes => mes === null ? 'Meta fora do período simulado' :
  mes === 0 ? 'Valor disponível agora' : `Meta atingida no mês ${mes}`;

function linha(container, campos, preencher) {
  const row = document.createElement('div');
  row.className = 'linha';
  row.innerHTML = campos + '<button type="button">Remover linha</button>';
  el(container).append(row);
  preencher?.(row);
  row.querySelector('button').addEventListener('click', () => row.remove());
  return row;
}

function custo(nome = '', valor = '', essencial = false) {
  return linha('itens', '<label>Item<input class="nome" required maxlength="90"></label><label>Valor (R$)<input class="valor" type="number" min="0.01" step="0.01" required></label><label class="check"><input class="essencial" type="checkbox"> Primeira etapa</label>', row => {
    row.querySelector('.nome').value = nome;
    row.querySelector('.valor').value = valor;
    row.querySelector('.essencial').checked = essencial;
  });
}

custo('Móveis e montagem', 6000, true);
custo('Eletrodomésticos', 4800);
custo('Instalação e frete', 1200);
el('adicionar').onclick = () => custo().querySelector('input').focus();
el('mais-ajuste').onclick = () => linha('ajustes', '<label>Mês<input class="mes" type="number" min="1" max="120" required></label><label>Entrada ou gasto (R$)<input class="valor" type="number" step="0.01" required></label>').querySelector('input').focus();

let ultimo;
function cartao(titulo, valor, detalhe) {
  const article = document.createElement('article');
  const heading = document.createElement('h3');
  const amount = document.createElement('strong');
  const description = document.createElement('p');
  heading.textContent = titulo;
  amount.textContent = valor;
  description.textContent = detalhe;
  article.append(heading, amount, description);
  return article;
}

el('plano').addEventListener('submit', event => {
  event.preventDefault();
  const itens = [...el('itens').children].map(row => ({
    nome: row.querySelector('.nome').value.trim(),
    valor: centavos(row.querySelector('.valor')),
    essencial: row.querySelector('.essencial').checked,
  }));
  if (!itens.length) {
    custo().querySelector('input').focus();
    return;
  }
  const ajustes = {};
  for (const row of el('ajustes').children) {
    const mes = Number(row.querySelector('.mes').value);
    ajustes[mes] = (ajustes[mes] ?? 0) + centavos(row.querySelector('.valor'));
  }
  const parcelas = Number(el('parcelas').value);
  const parcela = centavos(el('parcela'));
  if ((parcela > 0) !== (parcelas > 0) || (!parcelas && centavos(el('entrada')) > 0)) {
    el('parcela').setCustomValidity('Informe juntos o valor e o número de parcelas da proposta.');
    el('parcela').reportValidity();
    el('parcela').setCustomValidity('');
    return;
  }
  ultimo = simular({ itens, ajustes, parcelas, parcela,
    margem: Number(el('margem').value), meses: Number(el('meses').value),
    guardado: centavos(el('guardado')), sobra: centavos(el('sobra')), entrada: centavos(el('entrada')) });
  const { meta, primeiraEtapa, poupanca, etapa, totalParcelado, primeiroAperto, primeiroDeficit, fluxo } = ultimo;
  let detalhe = 'Informe uma proposta para comparar.';
  if (totalParcelado !== null) {
    if (primeiroAperto === 0) detalhe = 'A entrada supera o dinheiro guardado para o projeto.';
    else if (primeiroAperto !== null) detalhe = `Primeiro aperto no mês ${primeiroAperto}. A parcela supera a sobra do mês.`;
    else detalhe = 'As parcelas cabem na sobra informada para cada mês contratado.';
    if (primeiroDeficit > 0) detalhe += ` O caixa destinado ao projeto fica negativo no mês ${primeiroDeficit}.`;
  }
  el('cenarios').replaceChildren(
    cartao('Juntar para pagar', reais(meta), prazo(poupanca)),
    cartao('Fazer por etapas', primeiraEtapa ? reais(primeiraEtapa) : 'A definir', primeiraEtapa ? `${prazo(etapa)}. Itens restantes: ${reais(meta - primeiraEtapa)}.` : 'Marque os itens da primeira etapa.'),
    cartao('Parcelar', totalParcelado === null ? 'A simular' : reais(totalParcelado), detalhe),
  );
  el('fluxo').replaceChildren(...fluxo.map(row => {
    const tr = document.createElement('tr');
    const valores = [row.mes, reais(row.disponivel), reais(row.saldo), row.pagamento ? reais(row.aposParcela) : '—', totalParcelado === null ? '—' : reais(row.caixaParcelado)];
    for (const valor of valores) tr.insertCell().textContent = valor;
    if (row.pagamento && row.aposParcela < 0) tr.cells[3].className = 'negativo';
    if (totalParcelado !== null && row.caixaParcelado < 0) tr.lastChild.className = 'negativo';
    return tr;
  }));
  const lista = itens.map(item => `- ${item.nome} (${reais(item.valor)}${item.essencial ? ', primeira etapa' : ''})`).join('\n');
  el('pedido').value = `Revise os itens do meu projeto abaixo. Sugira custos que eu posso ter esquecido, diga quais hipóteses preciso confirmar e proponha três cenários para eu testar no simulador. Identifique perguntas de esclarecimento e use apenas os valores informados. Não solicite dados bancários nem indique produtos financeiros.\n\nItens:\n${lista}\n\nMargem aplicada: ${el('margem').value}%. Custo estimado com margem: ${reais(meta)}.`;
  el('aviso').textContent = '';
  el('resultado').hidden = false;
  el('resultado').focus();
});
el('copiar').onclick = async () => {
  try {
    await navigator.clipboard.writeText(el('pedido').value);
    el('aviso').textContent = 'Pedido copiado.';
  } catch {
    el('pedido').focus();
    el('pedido').select();
    el('aviso').textContent = 'Texto selecionado. Use o comando de copiar do seu dispositivo.';
  }
};
el('baixar').onclick = () => {
  const valor = n => (n / 100).toFixed(2).replace('.', ',');
  const linhas = ultimo.fluxo.map(row => [row.mes, valor(row.disponivel), valor(row.saldo), valor(row.pagamento), row.pagamento ? valor(row.aposParcela) : '', ultimo.totalParcelado === null ? '' : valor(row.caixaParcelado)].join(';'));
  const url = URL.createObjectURL(new Blob(['\uFEFF', ['Mês;Sobra;Saldo se só juntar;Parcela;Sobra após parcela;Caixa com a proposta', ...linhas].join('\r\n')], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'comparacao-mensal.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
