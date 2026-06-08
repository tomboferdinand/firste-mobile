import { inject, injectable } from "inversify"
import { VenteRepository } from "../repositories/VenteRepository.js"

@injectable()
export class VenteService {

 constructor(
  @inject(VenteRepository)
  private repo:VenteRepository
 ){}

 async createVente(data:any){

  return await this.repo.create(data)

 }

 async getVentes(){

  return await this.repo.findAll()

 }

 async updateVente(id:number,data:any){

  return await this.repo.update(id,data)

 }

 async deleteVente(id:number){

  return await this.repo.delete(id)

 }

   async getStats(){

      const ventes = await this.repo.findAll()

      if(ventes.length === 0){
         return { total:0, min:0, max:0 }
      }

      const montants = ventes.map(v => {

         const prix = Number(v.dataValues.prix)
         const quantite = Number(v.dataValues.quantite)

         return prix * quantite
      })

      const total = montants.reduce((a,b)=>a+b,0)

      const min = Math.min(...montants)

      const max = Math.max(...montants)

      return { total, min, max }
   }
}