import { Vente } from "../models/Vente.js";

export interface IVenteRepository {

  create(data: Partial<Vente>): Promise<Vente>;

  findAll(): Promise<Vente[]>;

  update(id: number, data: Partial<Vente>): Promise<void>;

  delete(id: number): Promise<void>;

}