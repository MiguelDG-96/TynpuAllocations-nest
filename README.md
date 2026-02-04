# TynpuAllocations Backend

Este es el backend para la aplicación de gestión de asignaciones de Tynpu, construido con **NestJS** siguiendo principios de **Arquitectura Hexagonal (Clean Architecture)**.

## 🚀 Tecnologías

*   **Framework:** NestJS
*   **Lenguaje:** TypeScript
*   **Base de Datos:** PostgreSQL
*   **ORM:** TypeORM
*   **Arquitectura:** Ports & Adapters (Domain, Application, Infrastructure)

## 📋 Características Implementadas

### 1. Gestión de Recursos (CRUD)
*   **Consultores:** Crear, listar, editar y eliminar consultores.
*   **Proyectos:** Crear, listar, editar y eliminar proyectos.
*   **Asignaciones:** Asignar consultores a proyectos en rangos de fechas específicos.

### 2. Reglas de Negocio (Domain Logic)
*   **Validación de Fechas:** No se permite crear una asignación donde la fecha de inicio sea posterior a la de fin.
*   **Prevención de Solapamiento:** El sistema valida automáticamente que un consultor no tenga asignaciones que se crucen en el tiempo (mismo día y horas superpuestas).
*   **Manejo de Errores:** Los errores de dominio se capturan y se transforman en respuestas HTTP legibles (400 Bad Request) para el frontend.

### 3. Persistencia Avanzada
*   **PostgreSQL:** Migración completa de persistencia en memoria a base de datos relacional.
*   **UUIDs:** Uso de identificadores únicos universales (`gen_random_uuid()`) generados automáticamente por la base de datos.
*   **Timestamps:** Las asignaciones guardan fecha y hora exacta (`timestamp`) para permitir turnos múltiples en un mismo día.
*   **Paginación:** Endpoints optimizados con `limit` y `offset` para soportar Infinite Scroll en el frontend.

## 🏛️ Arquitectura

El proyecto está estructurado en capas para desacoplar la lógica de negocio de la infraestructura:

```
src/
├── application/       # Casos de uso de la aplicación (Service Layer)
│   └── create-allocation.service.ts
├── domain/            # Reglas de negocio puras
│   ├── model/         # Entidades de dominio (Allocation, Consultant, Project)
│   └── ports/         # Interfaces de repositorios (Hexagon boundaries)
├── infrastructure/    # Implementación técnica
│   ├── controllers/   # Controladores REST API
│   └── persistence/   # Implementación de repositorios (TypeORM)
│       └── typeorm/
│           ├── entities/      # Entidades de BD
│           └── repositories/  # Adaptadores de BD
└── app.module.ts      # Configuración e Inyección de Dependencias
```

## 🛠️ Configuración y Ejecución

### Prerrequisitos
*   Node.js
*   PostgreSQL (Local o Docker)

### 1. Instalación
```bash
npm install
```

### 2. Configuración de Base de Datos
Asegúrate de que tu instancia de Postgres esté corriendo y ajusta las credenciales en `src/app.module.ts`:

```typescript
TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'localhost',
  username: 'postgres',
  password: 'tu_password',
  database: 'tynpudb',
  entities: [...],
  synchronize: true, // Auto-creación de tablas (Solo Desarrollo)
})
```

### 3. Ejecutar
```bash
# Modo desarrollo con recarga automática
npm run start:dev
```

## 📡 API Endpoints

### Projects
*   `GET /projects?limit=10&offset=0` - Listar proyectos (paginado)
*   `POST /projects` - Crear proyecto
*   `PUT /projects/:id` - Actualizar proyecto
*   `DELETE /projects/:id` - Eliminar proyecto

### Consultants
*   `GET /consultants?limit=10&offset=0` - Listar consultores (paginado)
*   `POST /consultants` - Crear consultor
*   `PUT /consultants/:id` - Actualizar consultor
*   `DELETE /consultants/:id` - Eliminar consultor

### Allocations
*   `GET /allocations` - Listar todas las asignaciones
*   `POST /allocations` - Crear asignación (valida solapamientos)
*   `PUT /allocations/:id` - Editar asignación
*   `DELETE /allocations/:id` - Eliminar asignación
