export class Conta{
  
  private _numero!:number;
  private _nome!:string;
  private _sobrenome!:string;
  private _email!:string;
  private _telefone!:string;
  private _diaAniver!:number;

  constructor(numero:number,nome:string, sobrenome:string, email:string, telefone:string, diaAniver:number){
    this._numero = numero;
    this._nome = nome;
    this._sobrenome = sobrenome;
    this._email = email;
    this._telefone = telefone;
    this._diaAniver = diaAniver;
  }
  public get numero(){
    return this._numero;
  }
  public set numero(numero:number){
    this._numero = numero;
  }

  public get nome(){
    return this._nome;
  }
  public set nome(nome:string){
    this._nome = nome;
  }
   
  public get sobrenome(){
    return this._sobrenome;
  }
  public set sobrenome(sobrenome:string){
    this._sobrenome = sobrenome;
  }  

  public get email(){
    return this._email;
  }
  public set email(email:string){
    this._email = email;
  }

  public get telefone(){
    return this._telefone;
  }
  public set telefone(telefone:string){
    this._telefone = telefone;
  }

  public get diaAniver(){
    return this._diaAniver;
  }
  public set diaAniver(diaAniver:number){
    this._diaAniver = diaAniver;
  } 
  
  public visualizar(): void{
    console.log("\n*****************************************************");
    console.log("Dados da Conta:");
    console.log("*******************************************************");
    console.log(`Numero da conta: ${this._numero}`);
    console.log(`Nome Completo: ${this._nome} ${this._sobrenome}`);
    console.log(`Email: ${this._email}`);
    console.log(`Telefone: ${this._telefone}`);
    console.log(`Dia do aniversario: ${this._diaAniver}`);
    console.log(`*******************************************************"`);
  }


}