import { Router } from "express"
import { container } from "../container/inversify.config.js"
import { VenteController } from "../controllers/VenteController.js"

const router = Router()

const controller = container.get(VenteController)

router.post("/ventes",controller.create)

router.get("/ventes",controller.getAll)

router.put("/ventes/:id",controller.update)

router.delete("/ventes/:id",controller.delete)

router.get("/ventes/stats",controller.stats)

export default router