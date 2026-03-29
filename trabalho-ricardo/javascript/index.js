import { PagamentoCartao, PagamentoPix } from './pagamento.js';
// Variáveis criadas para receber os valores preenchidos do formulário
const form = document.getElementById('formPagamento');
const selectMetodo = document.getElementById('metodoPagamento');
const divCartao = document.getElementById('areaCartao');
// Variáveis responsáveis pela conversão dos valores inseridos no formulário para tipos corretos com sua função
const inputValor = document.getElementById('valorInput');
const inputNome = document.getElementById('nomeTitular');
const inputNumero = document.getElementById('numeroCartao');
// Esse é o evento que é responsável por mudar as divs de forma de pagamento 
// De acordo com a forma de pagamento que for selecionada
selectMetodo.addEventListener('change', () => {
    if (selectMetodo.value === 'cartao') {
        divCartao.style.display = 'block';
        inputNome.required = true;
        inputNumero.required = true;
    }
    else {
        divCartao.style.display = 'none';
        inputNome.required = false;
        inputNumero.required = false;
    }
});
// Evento que ocorre no momento que o botão é pressionado
form.addEventListener('submit', (event) => {
    // Impede o recarregamento da página (POST padrão)
    event.preventDefault();
    // Captura o valor do momento do clique e converte string para número
    const valor = Number(inputValor.value);
    // Essa variável vai servir para validar os dados informados e gerar condicionais
    const metodo = selectMetodo.value;
    // Essa parte serve para não permitir dados incorretos/inesperados no valor
    if (!valor || valor <= 0) {
        alert("Por favor, insira um valor maior que zero.");
        selectMetodo.focus();
        return;
    }
    // Retorna erro caso a forma de pagamento não tenha sido selecionada
    // no momento do clique
    if (metodo === "") {
        alert("Insira uma forma de pagamento.");
        return;
    }
    // Variável polimórfica, para interagir com classes que herdam atributos da interface IPagamento
    let pagamento;
    // Essa área vai limitar os tipos de dados que podem/devem ser inseridos quando
    // a forma de pagamento selecionado for "cartão"
    if (metodo === 'cartao') {
        // Isso anula os espaços que o usuário pode inserir quando digita os números do cartão
        const nome = inputNome.value.trim();
        const numero = inputNumero.value.trim();
        // Não permite que esses espaços fiquem em branco
        if (nome === "" || numero === "") {
            alert("Para pagamento com cartão, nome e número são obrigatórios.");
            return;
        }
        if (numero.length < 16) {
            alert("O número do cartão deve ter 16 dígitos.");
            return;
        }
        pagamento = new PagamentoCartao(valor, inputNome.value, inputNumero.value);
        pagamento.processar();
    }
    if (selectMetodo.value === 'pix') {
        pagamento = new PagamentoPix(valor);
        pagamento.processar();
    }
    alert("Iniciando Transação");
});
//# sourceMappingURL=index.js.map