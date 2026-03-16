import { Calcado } from "./calcado";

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
/*   let sandalia01:Sandalia = new Sandalia("Preto", "Havaianas Top", 39, "sim");
  let sandalia02:Sandalia = new Sandalia("Bege", "Melissa Sun", 37, "não")
  let sandalia03:Sandalia = new Sandalia("Marrom", "Sandália de Couro Pegada", 42, "não")
  let sandalia04:Sandalia = new Sandalia("Rosa", "Ipanema Charm", 36, "sim")
  let sandalia05:Sandalia = new Sandalia("Azul", "Kenner Summer", 41, "sim")
  
  const listaSandalia = [sandalia01,sandalia02,sandalia03,sandalia04,sandalia05]; */





