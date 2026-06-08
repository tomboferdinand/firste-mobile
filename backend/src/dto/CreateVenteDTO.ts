import { IsString, IsNumber, Min } from "class-validator"

export class CreateVenteDTO {
  @IsString()
  design!: string

  @IsNumber()
  @Min(1)
  prix!: number

  @IsNumber()
  @Min(1)
  quantite!: number
}