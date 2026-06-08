import { VenteController } from "../controllers/VenteController.js"
import { VenteRepository } from "../repositories/VenteRepository.js"
import { VenteService } from "../services/VenteService.js"


const venteRepository = new VenteRepository()

const venteService = new VenteService(venteRepository)

const venteController = new VenteController(venteService)

export {

  venteController

}