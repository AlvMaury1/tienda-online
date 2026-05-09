import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Orden } from 'src/orden/entities/orden.entity';
import { Producto } from 'src/producto/entities/producto.entity';
import { Repository } from 'typeorm';
import { CreateIncluyeDto } from './dto/create-incluye.dto';
import { UpdateIncluyeDto } from './dto/update-incluye.dto';
import { Incluye } from './entities/incluye.entity';

@Injectable()
export class IncluyeService {
  constructor(
    @InjectRepository(Incluye) 
    private readonly incluyeRepository: Repository<Incluye>,
    @InjectRepository(Orden)
    private readonly ordenRepository: Repository<Orden>,
    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>

  )
  {}

  async create(createIncluyeDto: CreateIncluyeDto ) {
    const { idOrden, idProducto, cantidad, precio_unitario } = createIncluyeDto;
    const orden = await this.ordenRepository.findOne({ where: { idOrden } });
    if (!orden) {
      throw new NotFoundException(`Orden con id ${idOrden} no encontrada`);
    }
    const producto = await this.productoRepository.findOne({ where: { idProducto } });
    if (!producto) {
      throw new NotFoundException(`Producto con id ${idProducto} no encontrado`);
    }
    const incluye = this.incluyeRepository.create({
      orden,
      producto,
      cantidad,
      precio_unitario,
    });
    return this.incluyeRepository.save(incluye);
    
  }

 async findAll() {
    return await this.incluyeRepository.find({ relations: ['orden', 'producto']});
  }

  async findOne(id: number) {
    const incluye = await this.incluyeRepository.findOne({
      where: { idOrdenProducto: id },
      relations: ['orden', 'producto'],
    });
    if (!incluye) throw new NotFoundException(`Incluye con id ${id} no encontrado`);
    return incluye;
  }
  async update(id: number, updateIncluyeDto: UpdateIncluyeDto) {
    await this.findOne(id);
    return this.incluyeRepository.update(id, updateIncluyeDto);
  }

  async remove(idOrden: number, idProducto: number) {
    const incluye = await this.incluyeRepository.findOne({
      where: { orden: { idOrden }, producto: { idProducto } },
    });
    if (!incluye) throw new NotFoundException(`Producto ${idProducto} no encontrado en la orden ${idOrden}`);
    return this.incluyeRepository.softDelete(incluye.idOrdenProducto);
  }
}
