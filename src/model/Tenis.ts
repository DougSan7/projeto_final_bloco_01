import { Calcado } from "./Calcado";

export class Tenis extends Calcado{

  private _alturaCano!: string;


  constructor(cor:string, modelo:string, tamanho:number, alturaCano:string){
    super(cor, modelo, tamanho);
    this._alturaCano = alturaCano;
  }

  public get altura(){
    return this._alturaCano;
  }
  public set alturaCano(alturaCano:string){
    this._alturaCano = alturaCano;
  } 

  public visualizar(): void {
    super.visualizar();
    console.log(`Altura do cano do calcado: ${this._alturaCano}`);
    console.log("\n*****************************************************");     
  }

}
