# Reconstruir o simulador Cabe no Meu Orçamento?

Você vai construir um simulador que mostra em que mês um projeto cabe no orçamento e compara três formas de pagar.

```mermaid
flowchart LR
    A[Itens, margem e sobra mensal] --> B[Projeção em centavos]
    B --> C[Prazo para juntar]
    B --> D[Prazo da primeira etapa]
    B --> E[Custo e fluxo das parcelas]
    C --> F[Comparação]
    D --> F
    E --> F
    F --> G[CSV e pedido copiável]
```

## Antes de começar

Tenha Git, Python 3, Node.js 20 ou mais novo e um navegador. O simulador roda estático. Seus cálculos locais dispensam conta e assinatura.

```text
kit/index.html             Formulário, resultados e exportação
kit/estilo.css             Layout responsivo
kit/app.mjs                Entrada, saída e pedido copiável
kit/calculo.mjs            Motor do fluxo mensal
kit/tests/calculo.test.mjs Casos reproduzíveis
guia/                      Orientação em três idiomas
editorial/                 Roteiros da série inicial
```

## O processo, do início ao fim

1. **⚙️ Obtenha o projeto.** Em uma pasta vazia, rode `git clone https://github.com/inematds/cabe-no-orcamento.git .`.
2. **🤖 Entenda o motor.** Abra `kit/calculo.mjs` no seu agente e cole: “Mostre o caminho do custo de um item até a projeção mensal. Preserve os cálculos em centavos e mostre os testes antes de editar.”
3. **⚙️ Confira.** Rode `node --test kit/tests/*.test.mjs`. Os testes cobrem prazo, horizonte, entrada e falta de caixa.
4. **⚙️ Rode.** Execute `python3 -m http.server 8000` e abra `http://localhost:8000/kit/`. Clique em **Comparar caminhos** e procure R$ 13.200 e mês 14, além de R$ 6.600 e mês 5 para a primeira etapa.
5. **🧠 Adapte.** Troque os itens iniciais em `kit/app.mjs` e mantenha as mesmas regras de margem e projeção. Reexecute os testes.

## Operação

O cálculo acontece quando a pessoa envia o formulário. A hospedagem serve arquivos estáticos. O servidor local mostra as requisições no terminal e pode ser encerrado com Ctrl+C.

Se abrir apenas o arquivo HTML e o navegador bloquear o módulo JavaScript, use o servidor local do passo 4.
