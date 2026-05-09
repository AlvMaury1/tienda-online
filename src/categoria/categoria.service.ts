import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { Categoria } from './entities/categoria.entity';



@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(Categoria)
    private readonly categoriaRepository: Repository<Categoria>,
  ) {}
  async create(createCategoriaDto: CreateCategoriaDto) 
  {
    const categoria = this.categoriaRepository.create(createCategoriaDto);
    return await this.categoriaRepository.save(categoria);
  }

  async findAll() {
    return await this.categoriaRepository.find();
  }

  async findOne(id: number) {
    const caterogia = await this.categoriaRepository.findOne({ where: { idCategoria: id },relations: ['productos'] });
    if (!caterogia) {
      throw new NotFoundException(`Categoria with id ${id} not found`);
    }
    return caterogia;
  }

  async update(id: number, updateCategoriaDto: UpdateCategoriaDto) {
      await this.findOne(id);
      return await this.categoriaRepository.update(id, updateCategoriaDto);
  }

  async remove(id: number) {
    await this.findOne(id);
    return await this.categoriaRepository.softDelete(id);
  }
}
