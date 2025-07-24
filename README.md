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

## Diagrama de arquitectura
![Arquitectura](./assets/images/arquitectura.png)

## Documentación
Para ver la documentación completa, visitá: [Documentacion-challenge-interbanking](https://documentacion-challenge-interbanking.netlify.app/)

## Modelo de datos
![Modelo de datos](./assets/images/modelo-datos.png)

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
  config/         # Configuracion del ORM
  domain/         # Entidades, repositorios y value-objects
  infrastructure/ # Implementaciones (TypeORM)
  interface/      # Controladores / Excepciones
  modules/        # Agrupa lógica
```

## Endpoints principales
- **POST** `/companies` → Crear empresa
- **POST** `/bank-transfers` → Registrar transferencia
- **GET** `/companies/last-month-transfers` → Empresas con transferencias el último mes
- **GET** `/companies/last-month-adhesions` → Empresas adheridas el último mes

## AWS Lambda
- Carpeta a nivel base con el codigo. (AWS)
- Se utilizo Express para la codificación.
- Se sugiere Serverless framework para su despliegue.

---
> Proyecto de ejemplo para demostrar cómo implementar **NestJS + Clean Architecture** de forma modular y escalable.
