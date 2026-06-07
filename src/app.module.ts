import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriaModule } from './categoria/categoria.module';
import { ClienteModule } from './cliente/cliente.module';
import { IncluyeModule } from './incluye/incluye.module';
import { OrdenModule } from './orden/orden.module';
import { ProductoModule } from './producto/producto.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,}),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      
      useFactory:async (config: ConfigService) => ({
        type: 'postgres',
        host:config.get('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get('DB_USERNAME'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_NAME'),
        autoLoadEntities: true,
        synchronize: false,

      }),
      inject: [ConfigService]
    }),
    ClienteModule,
    OrdenModule,
    CategoriaModule,
    ProductoModule,
    IncluyeModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
