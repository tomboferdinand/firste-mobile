import { plainToClass } from "class-transformer"
import { validate } from "class-validator"
import type { Request, Response, NextFunction } from "express"

export const validateDTO = (dtoClass:any) => {

  return async (req:Request,res:Response,next:NextFunction)=>{

    const dtoObject = plainToClass(dtoClass, req.body)

    const errors = await validate(dtoObject)

    if(errors.length > 0){

      return res.status(400).json(errors)

    }

    req.body = dtoObject

    next()

  }

}