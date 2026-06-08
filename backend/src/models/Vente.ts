import { Model, DataTypes } from "sequelize"
import {sequelize} from "../config/database.js"

export class Vente extends Model {

 public id!:number
 public codeProduit!:string
 public design!:string
 public prix!:number
 public quantite!:number

}

Vente.init({

 id:{
  type:DataTypes.INTEGER,
  autoIncrement:true,
  primaryKey:true
 },

 codeProduit:{
  type:DataTypes.STRING,
  unique:true
 },

 design:{
  type:DataTypes.STRING,
  allowNull:false
 },

 prix:{
  type:DataTypes.FLOAT,
  allowNull:false
 },

 quantite:{
  type:DataTypes.INTEGER,
  allowNull:false
 }

},{
 sequelize,
 tableName:"ventes"
})

Vente.afterCreate(async (vente:any)=>{

 const code = "PRD-" + vente.id.toString().padStart(3,"0")

 await Vente.update(
  { codeProduit: code },
  { where: { id: vente.id } }
 )

})