# rent-car-system

Sistema completo de alquiler de vehículos con arquitectura de microservicios (Spring Boot) y frontend moderno (Angular).

---

## Autor

Carlos Eduardo León Bedoya

## Universidad

UNIR

## Materia

Desarrollo de Aplicaciones Web

---

## Descripción del Sistema

**rent-car-system** es una plataforma completa para la gestión de alquiler de vehículos. El sistema consta de un backend basado en microservicios con Spring Boot y un frontend moderno desarrollado en Angular con Material Design.

### Características Principales

- Arquitectura de microservicios con Spring Cloud
- Frontend moderno con Angular 18 y Angular Material
- Comunicación entre servicios mediante OpenFeign
- Gateway como punto único de entrada
- Service Discovery con Eureka
- Despliegue containerizado con Docker
- Diseño responsivo y accesible

---

## Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────────┐
│                    Docker Network                            │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Frontend (Angular)                      │   │
│  │                   :4200                              │   │
│  │           rent-car-frontend                          │   │
│  └──────────────────────┬───────────────────────────────┘   │
│                         │ HTTP                              │
│                         ▼                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Gateway Server                          │   │
│  │                   :8080                              │   │
│  └──────────────────────┬───────────────────────────────┘   │
│                         │                                   │
│      ┌──────────────────┼──────────────────┐               │
│      │                  │                  │               │
│      ▼                  ▼                  ▼               │
│  ┌────────┐      ┌────────────┐     ┌────────────┐        │
│  │ Eureka │      │ Vehículos  │     │Operaciones │        │
│  │ :8761  │      │   :8081    │     │   :8082    │        │
│  └────────┘      └────────────┘     └────────────┘        │
│                         │                  │               │
│                         └────────┬─────────┘               │
│                                  │                          │
│                           ┌──────▼──────┐                   │
│                           │  PostgreSQL  │                  │
│                           │    :5432    │                   │
│                           └─────────────┘                   │
└─────────────────────────────────────────────────────────────┘
```

---

## Componentes del Sistema

### Backend (Spring Boot)

| Servicio | Puerto | Descripción |
|----------|--------|-------------|
| **Eureka Server** | 8761 | Service Discovery |
| **Gateway Server** | 8080 | API Gateway |
| **Vehículos Service** | 8081 | CRUD de vehículos |
| **Operaciones Service** | 8082 | Gestión de alquileres |
| **PostgreSQL** | 5432 | Base de datos |

### Frontend (Angular)

| Componente | Ruta | Descripción |
|------------|------|-------------|
| **Dashboard** | `/` | Estadísticas y resumen |
| **Vehículos** | `/vehiculos` | CRUD de vehículos |
| **Nuevo Vehículo** | `/vehiculos/nuevo` | Formulario de creación |
| **Editar Vehículo** | `/vehiculos/editar/:id` | Formulario de edición |
| **Operaciones** | `/operaciones` | Historial de alquileres |
| **Nuevo Alquiler** | `/operaciones/alquilar` | Formulario de alquiler |

---

## Tecnologías

### Backend
- Java 21
- Spring Boot 3.5.14
- Spring Cloud 2025.0.2
- Spring Cloud Gateway
- Spring Cloud Eureka
- OpenFeign
- Spring Data JPA
- PostgreSQL
- Swagger / OpenAPI

### Frontend
- Angular 18
- Angular Material 18
- TypeScript 5
- RxJS
- SCSS
- Nginx

### DevOps
- Docker
- Docker Compose
- Git

---

## Ejecución Rápida

### Requisitos

- Docker Desktop
- Git
- Node.js 18+ (opcional, para desarrollo frontend)
- Java 21 (opcional, para desarrollo backend)

### Iniciar todo el sistema

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd rent-car-system

# Iniciar todos los servicios
docker compose up --build
```

### URLs del Sistema

| Servicio | URL | Descripción |
|----------|-----|-------------|
| **Frontend** | http://localhost:4200 | Interfaz de usuario |
| **Gateway** | http://localhost:8080 | API Gateway |
| **Eureka** | http://localhost:8761 | Service Discovery |
| **Swagger Vehículos** | http://localhost:8081/swagger-ui.html | API Docs |
| **Swagger Operaciones** | http://localhost:8082/swagger-ui.html | API Docs |

---

## Endpoints de la API

### Vehículos (a través del Gateway)

```http
GET    /vehiculos              # Listar todos
POST   /vehiculos              # Crear vehículo
PUT    /vehiculos/{id}         # Editar vehículo
DELETE /vehiculos/{id}         # Eliminar vehículo
GET    /vehiculos/marca/{marca}      # Buscar por marca
GET    /vehiculos/modelo/{modelo}    # Buscar por modelo
GET    /vehiculos/disponible/{bool}  # Filtrar por disponibilidad
```

### Operaciones (a través del Gateway)

```http
GET    /operaciones              # Listar todas
POST   /operaciones/alquilar     # Crear alquiler
POST   /operaciones/cancelar/{id} # Cancelar operación
GET    /operaciones/{id}         # Obtener por ID
```

---

## Ejemplo de Uso

### Crear vehículo

```bash
curl -X POST http://localhost:8080/vehiculos \
  -H "Content-Type: application/json" \
  -d '{
    "marca": "Toyota",
    "modelo": "Corolla",
    "placa": "ABC123",
    "precioDia": 50.0,
    "disponible": true
  }'
```

### Alquilar vehículo

```bash
curl -X POST http://localhost:8080/operaciones/alquilar \
  -H "Content-Type: application/json" \
  -d '{
    "vehiculoId": 1,
    "cliente": "Juan Pérez",
    "fechaInicio": "2026-05-20",
    "fechaFin": "2026-05-25"
  }'
```

---

## Estructura del Repositorio

```
rent-car-system/
├── eureka-server/          # Servicio de descubrimiento
├── gateway-server/         # API Gateway
├── vehiculos-service/      # Microservicio de vehículos
├── operaciones-service/    # Microservicio de operaciones
├── rent-car-frontend/      # Frontend Angular
├── docker-compose.yml      # Orquestación Docker
├── README.md               # Este archivo
├── README-BACKEND.md       # Documentación backend
└── .gitignore
```

---

## Documentación

- **[README Principal](README.md)** - Este archivo
- **[README Backend](README-BACKEND.md)** - Documentación detallada del backend
- **[README Frontend](rent-car-frontend/README.md)** - Documentación detallada del frontend

---

## Comandos Docker

```bash
# Iniciar todos los servicios
docker compose up --build

# Iniciar en segundo plano
docker compose up -d --build

# Ver contenedores en ejecución
docker ps

# Ver logs
docker compose logs -f

# Ver logs de un servicio específico
docker compose logs frontend

# Detener todos los servicios
docker compose down

# Detener y eliminar volúmenes (borra la base de datos)
docker compose down -v

# Reconstruir desde cero
docker compose up --build --force-recreate
```

---

## Desarrollo Local

### Backend

```bash
# En terminales separadas
cd eureka-server && mvn spring-boot:run
cd gateway-server && mvn spring-boot:run
cd vehiculos-service && mvn spring-boot:run
cd operaciones-service && mvn spring-boot:run
```

### Frontend

```bash
cd rent-car-frontend
npm install
ng serve
```

---

## Troubleshooting

### Docker Desktop no inicia

```bash
# Verificar WSL 2
wsl --version

# Si no está instalado
wsl --install
wsl --set-default-version 2

# Reiniciar Docker Desktop
wsl --shutdown
```

### Puerto en uso

```bash
# Verificar puertos en uso
netstat -ano | findstr :4200
netstat -ano | findstr :8080
netstat -ano | findstr :8081
netstat -ano | findstr :8082

# Detener contenedores
docker compose down
```

### Frontend no conecta al backend

1. Verificar que Docker Desktop esté corriendo
2. Verificar que los contenedores estén activos: `docker ps`
3. Verificar logs del Gateway: `docker compose logs gateway-server`
4. Verificar que el Gateway esté en http://localhost:8080

---

## Beneficios de la Arquitectura

- **Separación de responsabilidades** - Cada microservicio tiene una función específica
- **Escalabilidad horizontal** - Se pueden escalar servicios independientemente
- **Fácil mantenimiento** - Código organizado y modular
- **Despliegue independiente** - Actualizar un servicio sin afectar los demás
- **Tecnologías modernas** - Spring Boot, Angular, Docker
- **Preparado para producción** - Containerizado y documentado

---

## Licencia

Proyecto académico - UNIR

---

## Conclusión

**rent-car-system** demuestra la implementación práctica de una arquitectura moderna basada en microservicios con un frontend profesional, integrando múltiples tecnologías del ecosistema Spring y Angular para resolver un caso real de negocio.
