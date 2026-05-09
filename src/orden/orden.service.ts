import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Cliente } from 'src/cliente/entities/cliente.entity';
import { Repository } from 'typeorm';
import { CreateOrdenDto } from './dto/create-orden.dto';
import { UpdateOrdenDto } from './dto/update-orden.dto';
import { Orden } from './entities/orden.entity';

@Injectable()
export class OrdenService {
  constructor(
    @InjectRepository(Orden) 
    private readonly ordenRepository: Repository<Orden>,
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,

  )
  {}
  async create(createOrdenDto: CreateOrdenDto) {
      const {idCliente, estado, total} = createOrdenDto;
      const cliente = await this.clienteRepository.findOne({ where: { idCliente } });
      if (!cliente) {
        throw new NotFoundException(`Cliente con id ${idCliente} no encontrado`);
      }
      const orden = await this.ordenRepository.create({
        cliente,
        estado,
        total,
      });
      return this.ordenRepository.save(orden);
  }

  async findAll() {
    return await this.ordenRepository.find({relations: ['cliente']});
  }

  async findOne(id: number) {
    const orden = await this.ordenRepository.findOne({ where: { idOrden: id }, relations: ['cliente', 'ordenProductos'] });
    if (!orden) {
      throw new NotFoundException(`Orden con id ${id} no encontrada`);
    }
    return orden;
  }


  async update(id: number, updateOrdenDto: UpdateOrdenDto) 
  {
    await this.findOne(id);
    return this.ordenRepository.update(id, updateOrdenDto);
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.ordenRepository.softDelete(id);
  }
}
