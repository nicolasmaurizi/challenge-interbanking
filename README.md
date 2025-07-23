# ✅ Nest Clean Architecture API

Una API construida con **NestJS**, **TypeORM** y **PostgreSQL**, siguiendo principios de **Arquitectura Limpia**.

## Características
- Gestión de **Empresas** (PyME y Corporativas)
- Registro de **Transferencias Bancarias**
- Consultas:
  - Empresas que realizaron transferencias en el último mes
  - Empresas adheridas en el último mes
- Validaciones con **class-validator**
- Repositorios implementados con **TypeORM**
- Pruebas unitarias con **Jest**

## Requisitos previos
- Node.js >= 18
- PostgreSQL >= 14

## Cómo comenzar
```bash
git clone https://github.com/nicolasmaurizi/challenge-interbanking.git
cd challenge-interbanking
npm install
```

## Configuración
Crear un archivo `.env` en la raíz del proyecto con el siguiente contenido:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=postgres
DB_NAME=clean_arch_db
PORT=3000
```

## Ejecución
### Desarrollo
```bash
npm run start:dev
```
### Producción
```bash
npm run build
npm run start:prod
```

## Tests
```bash
npm run test
```

## Estructura del proyecto
```
src/
  application/    # Casos de uso
  domain/         # Entidades y repositorios
  infrastructure/ # Implementaciones (TypeORM)
  interface/      # Controladores
```

## Endpoints principales
- **POST** `/companies` → Crear empresa
- **POST** `/bank-transfers` → Registrar transferencia
- **GET** `/companies/last-month-transfers` → Empresas con transferencias el último mes
- **GET** `/companies/last-month-adhesions` → Empresas adheridas el último mes

---
> Proyecto de ejemplo para demostrar cómo implementar **NestJS + Clean Architecture** de forma modular y escalable.
