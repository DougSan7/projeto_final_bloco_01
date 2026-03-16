import { ContaRepository } from "../../repository/ContaRepository";
import { Conta } from "../model/Conta";


export class ContaController implements ContaRepository{

  private listaContas: Array<Conta> = new Array<Conta>;
  numero:number = 0;

  buscarPorNumero(numero: number): void {
    
    let buscaConta = this.buscarNoArray(numero);

    if (buscaConta != null){
        buscaConta.visualizar();
    }else{
      console.log(`\nA Conta de numero: ${numero} não foi encontrada!`);
    }
  }
  
  listarTodos(): void {
    console.log("Lista de todas as contas registradas!\n");
    
    let buscaConta = this.buscarNoArray(this.numero); 
    
    if (buscaConta != null){ 
      for(let conta of this.listaContas){
        conta.visualizar();
      }  
    }else{
      console.log("Não ha contas cadastradas!");
    }
  }   

  cadastrar(conta:Conta): void{
    this.listaContas.push(conta);
    console.log("\n Conta numero:" + conta.numero + " foi criada com sucesso!");
  }
  
  
  atualizar(conta: Conta): void {

    let buscaConta = this.buscarNoArray(conta.numero); 

    if (buscaConta != null) {
      this.listaContas [this.listaContas.indexOf(buscaConta)] = conta;
        console.log(`\nA Conta de numero: ${conta.numero} foi atualizada com sucesso!`);
    } else{
      console.log(`\nA Conta de numero:  ${conta.numero} 
      não foi encontrada!`);
    }  
  }

  deletar(numero:number): void{
    try {
      let buscaConta = this.buscarNoArray(numero);
      let encontrado:boolean = false;    
      
      if(buscaConta != null){
        this.listaContas.splice(this.listaContas.indexOf(buscaConta),1);
        console.log(`\nA conta de numero: ${numero} foi apagada com sucesso!`);
      }else if (buscaConta == null){
        throw new Error(`\nA Conta não foi encontrada!`);
      }
    } catch (error:any) {
      console.log(error.message);
    }
    
  }














  public buscarNoArray(numero: number | null): Conta | null{
    
    for (let conta of this.listaContas){
      if (conta.numero == numero)
        return conta;
    }
    return null;
  }

  public gerarNumero(): number{
    return ++ this.numero;
  }

}



