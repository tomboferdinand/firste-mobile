import type { Request,Response } from "express"
import { inject, injectable } from "inversify"
import { VenteService } from "../services/VenteService.js"


@injectable()
export class VenteController{

    constructor(
    @inject(VenteService)
    private service:VenteService
    ){}

    create = async(req:Request,res:Response)=>{

        const vente = await this.service.createVente(req.body)

        res.json(vente)
    }

    getAll = async(req:Request,res:Response)=>{

        const ventes = await this.service.getVentes()

        res.json(ventes)

    }

    update = async(req:Request,res:Response)=>{

        const id = Number(req.params.id)

        const vente = await this.service.updateVente(id,req.body)

        res.json(vente)

    }

    delete = async(req:Request,res:Response)=>{

        const id = Number(req.params.id)

        await this.service.deleteVente(id)

        res.json({message:"supprimé"})

    }

    stats = async(req:Request,res:Response)=>{

        const result = await this.service.getStats()

        res.json(result)

    }
}