import "reflect-metadata"
import { Container } from "inversify"
import { VenteRepository } from "../repositories/VenteRepository.js"
import { VenteService } from "../services/VenteService.js"
import { VenteController } from "../controllers/VenteController.js"

const container = new Container()

container.bind(VenteRepository).toSelf()
container.bind(VenteService).toSelf()
container.bind(VenteController).toSelf()

export { container }