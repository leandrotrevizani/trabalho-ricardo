export interface IPagamento {
    valor: number;
    processar(): void;
}
export declare class PagamentoCartao implements IPagamento {
    valor: number;
    private nomeTitular;
    private numeroCartao;
    constructor(valor: number, nomeTitular: string, numeroCartao: string);
    processar(): void;
}
export declare class PagamentoPix implements IPagamento {
    valor: number;
    constructor(valor: number);
    processar(): void;
}
//# sourceMappingURL=pagamento.d.ts.map