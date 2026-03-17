import { Tenis } from "./Tenis";
import { Sandalia } from "./Sandalia";


export function listaT():void{
  
  const listaT: Array<Tenis> = new Array<Tenis>;
 
  let tenis01:Tenis = new Tenis("Preto", "Nike Air Max 90", 42, "alto");
  let tenis02:Tenis = new Tenis("Branco", "Adidas Superstar", 40, "baixo");
  let tenis03:Tenis = new Tenis("Vermelho", "Vans Old Skool", 41, "baixo");
  let tenis04:Tenis = new Tenis("Azul", "Asics Gel Nimbus", 43, "alto");
  let tenis05:Tenis = new Tenis("Cinza", "Puma Suede Classic", 39, "baixo");

  listaT.push(tenis01,tenis02,tenis03,tenis04,tenis05);
  console.log(listaT);
}

export function ListaS():void{

  const ListaS: Array<Sandalia> = new Array<Sandalia>();


  let sandalia01:Sandalia = new Sandalia("Preto", "Havaianas Top", 39, "sim");
  let sandalia02:Sandalia = new Sandalia("Bege", "Melissa Sun", 37, "não");
  let sandalia03:Sandalia = new Sandalia("Marrom", "Sandália de Couro Pegada", 42, "não");
  let sandalia04:Sandalia = new Sandalia("Rosa", "Ipanema Charm", 36, "sim");
  let sandalia05:Sandalia = new Sandalia("Azul", "Kenner Summer", 41, "sim");
  
  ListaS.push(sandalia01,sandalia02,sandalia03,sandalia04,sandalia05);
  console.log(ListaS);

} 


