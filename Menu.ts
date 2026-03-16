import readlinesync = require("readline-sync");


export function Main(){

  let opcao:number;
  
  let nome, sobrenome, email, telefone, dataAniver: string; 
  let pedido:number;
 
  do {


    console.log("*****************************************************");
    console.log("                   Seja bem vindo a                  ");
    console.log("                       SKTenis                       ");
    console.log("                                                     ");
    console.log("*****************************************************");
    console.log("O que deseja fazer?");
    console.log("*****************************************************");
    console.log("                                                     ");
    console.log("            1 - Criar Conta                          ");
    console.log("            2 - Listar todas as Contas               ");
    console.log("            3 - Atualizar minha conta                ");
    console.log("            4 - Apagar Conta                       \n");
    console.log("            5 - Fazer um pedido                      ");
    console.log("            6 - Visualizar meu pedido                ");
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
        
        console.log("Digite sua data de aniversario: ");
        dataAniver = readlinesync.question(""); 
        console.clear();

        console.log("Cadastro Concluido com sucesso!")
        
        keyPress();
        console.clear();
        break;
      case 2:
        console.log("\nListar todas as Contas\n");
        
        keyPress();
        console.clear();
        break;
      case 3:
        console.log("\nAtualizar minha conta\n");

        keyPress();
        console.clear();
        break;
      case 4:
        console.log("\nApagar Conta\n");

        keyPress();
        console.clear();
        break;
      case 5:
        console.log("\nAtualizar meu pedido\n");

        keyPress();
        console.clear();
        break;
      case 6:
        console.log("\nVisualizar meu pedido\n");

        keyPress();
        console.clear();
        break;
      case 7:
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