# Tienda Online API

API REST para gestión de tienda online desarrollada con NestJS, TypeORM y PostgreSQL.

## Tecnologías

- NestJS
- TypeORM
- PostgreSQL
- class-validator
- Scalar (documentación)

## Requisitos previos

- Node.js v18 o superior
- PostgreSQL instalado y corriendo

## Instalación

1. Clonar el repositorio

```bash
git clone https://github.com/AlvMaury1/tienda-online.git
cd tienda-online
```

2. Instalar dependencias

```bash
npm install
```

3. Crear la base de datos en PostgreSQL

```sql
CREATE DATABASE tienda_online;
```

4. Configurar la conexión en `src/app.module.ts`

```typescript
TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'tu_contraseña',
  database: 'tienda_online',
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
  synchronize: true,
})
```

## Correr el proyecto

```bash
# Modo desarrollo
npm run start:dev

# Modo producción
npm run start:prod
```

## Documentación

Con el proyecto corriendo, abre en el navegador:

```
http://localhost:3000/api-docs
```

## Endpoints

| Módulo | Ruta base |
|--------|-----------|
| Clientes | `/clientes` |
| Categorías | `/categorias` |
| Productos | `/productos` |
| Órdenes | `/ordenes` |
| Orden-Producto | `/orden_producto` |

Cada módulo expone: `GET`, `GET /:id`, `POST`, `PATCH /:id`, `DELETE /:id`

## Relaciones

- **Categoría → Producto** (1 a N)
- **Cliente → Orden** (1 a N)
- **Orden ↔ Producto** (N a M mediante tabla `orden_producto`)
