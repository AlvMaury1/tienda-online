import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateIncluyeDto } from './dto/create-incluye.dto';
import { UpdateIncluyeDto } from './dto/update-incluye.dto';
import { IncluyeService } from './incluye.service';

@ApiTags('orden_producto')
@Controller('orden_producto')
export class IncluyeController {
  constructor(private readonly incluyeService: IncluyeService) {}

  @Post()
  create(@Body() createIncluyeDto: CreateIncluyeDto) {
    return this.incluyeService.create(createIncluyeDto);
  }

  @Get()
  findAll() {
    return this.incluyeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.incluyeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateIncluyeDto: UpdateIncluyeDto) {
    return this.incluyeService.update(+id, updateIncluyeDto);
  }

  @Delete(':id/productos/:productId')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Param('productId', ParseIntPipe) productId: number,
  ) {
    return this.incluyeService.remove(id, productId);
  }
}
