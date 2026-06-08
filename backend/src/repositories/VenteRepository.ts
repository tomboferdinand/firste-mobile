import { injectable } from "inversify"
import { Vente } from "../models/Vente.js"

@injectable()
export class VenteRepository {

 async create(data:any){
    const vente = await Vente.create(data)

    return await Vente.findByPk(vente.id)
 }

 async findAll(){
  return Vente.findAll()
 }

 async findById(id:number){
  return Vente.findByPk(id)
 }

 async update(id:number,data:any){

  const vente = await Vente.findByPk(id)

  if(!vente) throw new Error("Vente non trouvée")

  await vente.update(data)

  return vente
 }

 async delete(id:number){

  const vente = await Vente.findByPk(id)

  if(!vente) throw new Error("Vente non trouvée")

  await vente.destroy()

 }

}