import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdenService } from './orden.service';
import { OrdenController } from './orden.controller';
import { Orden } from './entities/orden.entity';
import { Cliente } from 'src/cliente/entities/cliente.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Orden, Cliente])],
  controllers: [OrdenController],
  providers: [OrdenService],
})
export class OrdenModule {}
