import readlinesync = require("readline-sync");
import {Conta} from "./src/model/Conta";
import { Sandalia } from "./src/model/Sandalia";
import { Tenis } from "./src/model/Tenis";
import { ContaController } from "./src/Controller/ContaController";
import { ListaS, listaT, } from "./src/model/Pedido";

export function Main(){

  let numeroAt, opcao, numero, nome, sobrenome, email, telefone, diaAniver: number; 
  
  let contas: ContaController = new ContaController();

  do {


    console.log("*****************************************************");
    console.log("                   Seja bem vindo a                  ");
    console.log("                       SKTenis                       ");
    console.log("*****************************************************");
    console.log("O que deseja fazer?");
    console.log("*****************************************************");
    console.log("                                                     ");
    console.log("            1 - Criar Conta                          ");
    console.log("            2 - Listar contas cadastradas            ");
    console.log("            3 - Atualizar minha conta                ");
    console.log("            4 - Apagar Conta                         ");
    console.log("            5 - Visualizar produtos                  ");
    console.log("            0 - Sair                                 ");
    console.log("                                                     ");
    console.log("*****************************************************");
    console.log("Entre com a opção desejada: ");
    opcao = readlinesync.questionInt();

    if(opcao == 0){
      console.clear(); 
      sobre();      
      return false;
    }
    
    switch(opcao){
      case 1:
        console.log("\nCriar Conta\n");

        console.log("Digite seu nome: ");
        nome = readlinesync.question("");

        console.log("Digite seu sobrenome: ");
        sobrenome = readlinesync.question("");

        console.log("Digite seu email: ");
        email = readlinesync.question(""); 
        
        console.log("Digite seu telefone: ");
        telefone = readlinesync.question(""); 
        
        console.log("Digite o dia do seu aniversario: ");
        diaAniver = readlinesync.questionInt(""); 
        console.clear();

        contas.cadastrar(new Conta(contas.gerarNumero(), nome, sobrenome,email,telefone,diaAniver));
        
        
        keyPress();
        console.clear();
        break;
      
      case 2:
        contas.listarTodos();
        
        keyPress();
        console.clear();
        break;
      
      case 3:
        console.log("\nAtualizar minha conta\n");

        console.log("Digite o numero da conta");
        numeroAt = readlinesync.questionInt("");        

        let conta = contas.buscarNoArray(numeroAt);

        if(conta != null){
          console.log("Digite seu nome: ");
          nome = readlinesync.question("");

          console.log("Digite seu sobrenome: ");
          sobrenome = readlinesync.question("");

          console.log("Digite seu email: ");
          email = readlinesync.question(""); 
          
          console.log("Digite seu telefone: ");
          telefone = readlinesync.question(""); 
          
          console.log("Digite o dia do seu aniversario: ");
          diaAniver = readlinesync.questionInt(""); 
          console.clear();

          contas.atualizar(new Conta(numeroAt, nome, sobrenome,email,telefone,diaAniver));
        }
        
        keyPress();
        console.clear();
        break;
      
      case 4:
        console.log("\nApagar Conta\n");

        console.log('Digite o numero da conta a ser apagada: ');
        numero = readlinesync.questionInt('');
        contas.deletar(numero);        
        keyPress();
        console.clear();
        break;
      
      case 5:
        console.log("\nVisualizar produtos\n");
        opcao = readlinesync.questionInt("Qual produto voce quer ver?\n\n [1] - Tenis \n [2] - Sandalia\n [3] - Todos os produtos\n              ");
        switch(opcao){
          case 1: 
            console.log('Todos os Tenis!');
            listaT();
            break;
          case 2:
            console.log('Todos as Sandalias!');
            ListaS();
            break;
          case 3:
            console.log('Todos as Produtos!');
            ListaS();
            listaT();
            break;
          default:
            console.log('Opcao invalida!');
            break;  
        }

        keyPress();
        console.clear();
        break;      
      default:
        console.log("\nOpcao invalida!\n");

        keyPress();
        console.clear();
        break;
    }

  }while(true)

}








function keyPress(): void {
  console.log("\nPressione enter para continuar...");
  readlinesync.prompt();
}

export function sobre(){
  console.log("\n*****************************************************");
  console.log("Obrigado e volte sempre!");
  console.log("Email para suporte - SKTenisLTDA@hotmail.com");
  console.log("Contato por telefone: (11)9XXXX-XXXX");
  console.log("Atendimento de Segunda a Sexto - 09:00 as 17:00");
  console.log("*****************************************************");
} 

Main();