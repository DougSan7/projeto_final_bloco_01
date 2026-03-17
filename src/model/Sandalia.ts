import { Calcado } from "./Calcado";


export class Sandalia extends Calcado{

  private _resistenteAgua!: string;

  constructor(cor:string, modelo:string, tamanho:number, resistenteAgua:string){
    super(cor, modelo, tamanho);
    this._resistenteAgua = resistenteAgua;    
  }

  public get resistenteAgua(){
    return this._resistenteAgua;
  }
  public set resistenteAgua(resistenteAgua:string){
    this._resistenteAgua = resistenteAgua;
  }
  
  public visualizar(): void {
    super.visualizar();
    console.log(`E resistente a agua: ${this._resistenteAgua}`);
      
  }

}





