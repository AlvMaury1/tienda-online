import { IsInt, IsNumber, IsPositive, Min } from 'class-validator';

export class CreateIncluyeDto {
  @IsInt()
  @IsPositive()
  idOrden: number;

  @IsInt()
  @IsPositive()
  idProducto: number;

  @IsInt()
  @Min(1)
  cantidad: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  precio_unitario: number;
}
