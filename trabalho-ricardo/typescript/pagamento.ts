export interface IPagamento {
    valor: number;
    processar(): void;
}

export class PagamentoCartao implements IPagamento {
    constructor(
        public valor: number,
        private nomeTitular: string,
        private numeroCartao: string
    ){

    }

    processar(): void {
        console.log(`Método escolhido: Cartão`);
        console.log(`Processando R$ ${this.valor}...`);
        console.log(`Titular: ${this.nomeTitular}`);
        console.log(`Número: ${this.numeroCartao}`);
    }
}

export class PagamentoPix implements IPagamento {
    constructor(
        public valor: number
    ){

    }

    processar(): void {
        console.log(`Método escolhido: Pix`);
        console.log(`Gerando QR para o valor de R$ ${this.valor}...`)
    }
}

