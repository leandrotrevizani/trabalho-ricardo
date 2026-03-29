export class PagamentoCartao {
    valor;
    nomeTitular;
    numeroCartao;
    constructor(valor, nomeTitular, numeroCartao) {
        this.valor = valor;
        this.nomeTitular = nomeTitular;
        this.numeroCartao = numeroCartao;
    }
    processar() {
        console.log(`Método escolhido: Cartão`);
        console.log(`Processando R$ ${this.valor}...`);
        console.log(`Titular: ${this.nomeTitular}`);
        console.log(`Número: ${this.numeroCartao}`);
    }
}
export class PagamentoPix {
    valor;
    constructor(valor) {
        this.valor = valor;
    }
    processar() {
        console.log(`Método escolhido: Pix`);
        console.log(`Gerando QR para o valor de R$ ${this.valor}...`);
    }
}
//# sourceMappingURL=pagamento.js.map