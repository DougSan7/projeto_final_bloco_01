import { Conta } from "../src/model/Conta";

export interface ContaRepository {

  buscarPorNumero(numero: number) : void;
  listarTodos(): void;
  cadastrar(conta:Conta): void;
  atualizar(conta:Conta): void;
  deletar(numero:number): void;


}
