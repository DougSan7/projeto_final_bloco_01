export abstract class Calcado{
  
  private _cor!: string;
  private _modelo!: string;
  private _tamanho!: number;

  constructor(cor:string, modelo:string, tamanho:number){
    this._cor = cor;
    this._modelo = modelo;
    this._tamanho = tamanho;
  }

  public get cor(){
    return this._cor;
  }
  public set cor(cor:string){
    this._cor = cor;
  }  

  public get modelo(){
    return this._modelo;
  }
  public set modelo(modelo:string){
    this._modelo = modelo;
  }


  public get tamanho(){
    return this._tamanho;
  }
  public set tamanho(tamanho:number){
    this._tamanho = tamanho;
  }


  public visualizar(): void{
    
    console.log("\n*****************************************************");
    console.log("Informacoes do produto:");
    console.log(`Modelo: ${this._modelo}`);
    console.log(`Cor: ${this._cor}`);
    console.log(`Tamanho: ${this._tamanho}`);
  }












}