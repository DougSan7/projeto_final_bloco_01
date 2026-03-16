import { Calcado } from "./calcado";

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
/*   let tenis01:Tenis = new Tenis("Preto", "Nike Air Max 90", 42, "alto");
  let tenis02:Tenis = new Tenis("Branco", "Adidas Superstar", 40, "baixo")
  let tenis03:Tenis = new Tenis("Vermelho", "Vans Old Skool", 41, "baixo")
  let tenis04:Tenis = new Tenis("Azul", "Asics Gel Nimbus", 43, "alto")
  let tenis05:Tenis = new Tenis("Cinza", "Puma Suede Classic", 39, "baixo")
  
  const listaTenis = [tenis01,tenis02,tenis03,tenis04,tenis05]; */