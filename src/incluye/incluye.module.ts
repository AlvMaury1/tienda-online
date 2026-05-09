import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Orden } from 'src/orden/entities/orden.entity';
import { Producto } from 'src/producto/entities/producto.entity';
import { Incluye } from './entities/incluye.entity';
import { IncluyeController } from './incluye.controller';
import { IncluyeService } from './incluye.service';

@Module({
  imports: [TypeOrmModule.forFeature([Incluye,Orden,Producto])],
  controllers: [IncluyeController],
  providers: [IncluyeService],
})
export class IncluyeModule {}
