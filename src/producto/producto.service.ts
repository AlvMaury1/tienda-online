import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Categoria } from 'src/categoria/entities/categoria.entity';
import { Repository } from 'typeorm';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Producto } from './entities/producto.entity';

@Injectable()
export class ProductoService {
  constructor(
    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>,
    @InjectRepository(Categoria)
    private readonly categoriaRepository: Repository<Categoria>,
  ) 
  {}
  async create(createProductoDto: CreateProductoDto) {
    const { idCategoria, nombre, descripcion, precio, stock } = createProductoDto;
    const categoria = await this.categoriaRepository.findOneBy({ idCategoria });
    if (!categoria) {
      throw new NotFoundException(`Categoria con id ${idCategoria} no encontrada`);
    }
    const producto = this.productoRepository.create({
      nombre,
      descripcion,
      precio,
      stock,
      categoria
    });
    return this.productoRepository.save(producto);
  }

  async findAll() {
    return await this.productoRepository.find({relations: ['categoria']});
  }

  async findOne(id: number) {
    const producto = await this.productoRepository.findOne({ where: { idProducto: id }, relations: ['categoria'] });
    if (!producto) {
      throw new NotFoundException(`Producto con id ${id} no encontrado`);
    }
    return producto;
  }

  async update(id: number, updateProductoDto: UpdateProductoDto) {
    await this.findOne(id);
    return await this.productoRepository.update(id, updateProductoDto);
  }

  async remove(id: number) {
    await this.findOne(id);
    return await this.productoRepository.softDelete(id);
  }
}
