import type { CreateVenteDTO } from "../dto/CreateVenteDTO.js";

export class VenteValidator {

  static validateCreate(data: CreateVenteDTO) {

    if (!data.numProduit) {
      throw new Error("numProduit requis");
    }

    if (!data.design) {
      throw new Error("design requis");
    }

    if (data.prix <= 0) {
      throw new Error("prix invalide");
    }

    if (data.quantite <= 0) {
      throw new Error("quantité invalide");
    }

  }

}