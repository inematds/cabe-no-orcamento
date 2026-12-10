# Cabe no Meu Orçamento?

[Simulador](kit/) · [Guia PT](guia/) · [EN](guia/en/) · [ES](guia/es/) · [Playbook](PLAYBOOK.md)

## O que é

Um simulador gratuito de despesas pessoais. Você informa o custo do projeto e a sobra mensal para comparar juntar dinheiro, fazer em etapas e simular parcelas. As contas rodam no navegador. O kit gera um pedido opcional para você revisar os itens do projeto com o assistente de IA que já usa.

## O processo, do início ao fim

1. **🧠 Liste.** Abra o simulador e registre os itens da despesa e a margem para imprevistos.
2. **🧠 Preencha.** Informe o dinheiro reservado, a sobra mensal e eventuais ajustes em meses específicos.
3. **⚙️ Compare.** Use **Comparar caminhos**. O motor calcula prazo e mostra a projeção mensal.
4. **🧠 Revise.** Use **Copiar pedido** para solicitar uma segunda leitura dos itens ou **Baixar comparação em CSV** para guardar a projeção.

## Instalação técnica

Com Python 3 e Node.js 20 ou mais novo, rode na raiz:

```sh
node --test kit/tests/*.test.mjs
python3 -m http.server 8000
```

Abra `http://localhost:8000/kit/`. O guia fica em `/guia/`. A interface de cálculo usa reais e está em português. Valor da primeira etapa inclui a margem e deriva dos itens marcados. A proposta aceita parcelas fixas e encargos à vista. O motor guarda valores em centavos.

## Roadmap

Mapeie o custo real → projete a sobra por mês → compare caminhos → revise com IA se quiser → decida com os seus números.
