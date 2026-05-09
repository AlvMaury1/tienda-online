import { IsInt, IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';

export class CreateOrdenDto {
  @IsInt()
  @IsPositive()
  idCliente: number;

  @IsString()
  @IsNotEmpty()
  estado: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  total: number;
}
