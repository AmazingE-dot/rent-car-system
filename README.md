
````md
# rent-car-system

Sistema de alquiler de vehículos desarrollado bajo arquitectura de microservicios utilizando Spring Boot, Spring Cloud y Docker.

---

## Autor

Carlos Eduardo León Bedoya

## Universidad

UNIR

## Materia

Desarrollo de Aplicaciones Web

---

# Descripción del Proyecto

**rent-car-system** es una plataforma backend orientada a la gestión de alquiler de vehículos. El sistema fue diseñado aplicando principios modernos de arquitectura distribuida mediante microservicios, permitiendo escalabilidad, mantenimiento independiente y comunicación entre servicios.

El proyecto permite:

- Gestión de vehículos
- Registro de operaciones de alquiler
- Cancelación de alquileres
- Actualización automática de disponibilidad
- Comunicación entre servicios
- Despliegue mediante Docker

---

## Arquitectura con Docker

```
┌─────────────────────────────────────────────────────────┐
│                    Docker Network                       │
│                                                         │
│  ┌─────────────┐                                        │
│  │   Gateway   │ :8080                                 │
│  └──────┬──────┘                                        │
│         │                                               │
│      ┌──┴───┬────────────┐                              │
│      │      │            │                              │
│  ┌───▼──┐ ┌▼──────┐ ┌────▼────┐                         │
│  │Eureka│ │Vehic. │ │Operac.  │                         │
│  │:8761 │ │:8081  │ │:8082    │                         │
│  └───┬──┘ └───┬───┘ └────┬────┘                         │
│      │        │          │                               │
│      │        └────┬─────┘                               │
│      │             │                                     │
│      └─────────────┼─────────────────────────────────┐   │
│                    │                                 │   │
└────────────────────┼─────────────────────────────────┼───┘
                     │                                 │
                ┌────▼────┐                       ┌────▼────┐
                │Postgres │ :5432                 │  Host   │
                │ rentcar │                       │ Browser │
                │  DB     │                       └─────────┘
                └─────────┘
```


# Arquitectura Implementada

El sistema está compuesto por los siguientes servicios:

## Eureka Server

Servidor de descubrimiento de servicios encargado de registrar y localizar microservicios activos.

**Puerto:** `8761`

---

## Gateway Server

Punto único de entrada al sistema. Redirige las solicitudes hacia los microservicios correspondientes.

**Puerto:** `8080`

---

## Vehiculos Service

Microservicio encargado de administrar la información de vehículos.

### Funciones

- Crear vehículo
- Consultar vehículos
- Editar vehículo
- Eliminar vehículo
- Buscar por marca, modelo y disponibilidad

**Puerto:** `8081`

---

## Operaciones Service

Microservicio encargado de gestionar alquileres de vehículos.

### Funciones

- Registrar alquiler
- Cancelar operación
- Consultar operaciones
- Validar disponibilidad del vehículo

**Puerto:** `8082`

---

## PostgreSQL

Base de datos relacional utilizada para persistencia de datos.

**Puerto:** `5432`

**Configuración:**
- **Database:** `rentcar_db`
- **Usuario:** `postgres`
- **Contraseña:** `123`

**Contenedores Docker:**

| Servicio | Puerto | Imagen |
|----------|--------|--------|
| postgres | 5432 | postgres:15 |
| eureka-server | 8761 | rent-car-system-eureka-server |
| gateway-server | 8080 | rent-car-system-gateway-server |
| vehiculos-service | 8081 | rent-car-system-vehiculos-service |
| operaciones-service | 8082 | rent-car-system-operaciones-service |

---

# Tecnologías Utilizadas

- Java 21
- Spring Boot
- Spring Cloud Gateway
- Spring Cloud Eureka
- OpenFeign
- Spring Data JPA
- PostgreSQL
- Docker
- Docker Compose
- Swagger / OpenAPI
- Maven

---

# Comunicación entre Servicios

El sistema implementa comunicación interna entre microservicios mediante OpenFeign.

### Ejemplo

**Operaciones Service** consulta **Vehiculos Service** para:

- validar existencia del vehículo
- verificar disponibilidad
- actualizar estado del vehículo

---

# Ejecución del Proyecto

## Requisitos

- Docker Desktop
- Git
- Java 21 (opcional para desarrollo local)

## Ejecutar sistema completo

```bash
docker compose up --build
```

**Nota:** La primera ejecución tarda varios minutos mientras Maven descarga las dependencias dentro de los contenedores.

## Comandos Docker útiles

```bash
# Ver contenedores en ejecución
docker ps

# Ver logs de todos los servicios
docker compose logs -f

# Ver logs de un servicio específico
docker compose logs vehiculos-service

# Detener todos los contenedores
docker compose down

# Detener y eliminar volúmenes (borra la base de datos)
docker compose down -v

# Reconstruir desde cero
docker compose up --build --force-recreate
```

## Ejecutar en segundo plano

```bash
docker compose up -d --build
```

## Verificar servicios registrados

Abre http://localhost:8761 para ver el dashboard de Eureka con todos los servicios registrados.`

---

# URLs del Sistema

## Eureka

`http://localhost:8761`

## Gateway

`http://localhost:8080`

## Swagger Vehículos

`http://localhost:8081/swagger-ui.html`

## Swagger Operaciones

`http://localhost:8082/swagger-ui.html`

---

# Endpoints Principales

## Vehículos

```http
GET  /vehiculos
POST /vehiculos
PUT  /vehiculos/{id}
DELETE /vehiculos/{id}
GET  /vehiculos/marca/{marca}
GET  /vehiculos/modelo/{modelo}
GET  /vehiculos/disponible/{disponible}
```

## Operaciones

```http
POST /operaciones/alquilar
POST /operaciones/cancelar/{id}
GET  /operaciones
GET  /operaciones/{id}
```

---

# Ejemplos de Uso

## Crear vehículo

```bash
curl -X POST http://localhost:8081/vehiculos \
  -H "Content-Type: application/json" \
  -d "{\"marca\":\"Toyota\",\"modelo\":\"Corolla\",\"placa\":\"ABC123\",\"precioDia\":50.0,\"disponible\":true}"
```

## Alquilar vehículo

```bash
curl -X POST http://localhost:8082/operaciones/alquilar \
  -H "Content-Type: application/json" \
  -d "{\"vehiculoId\":1,\"cliente\":\"Juan Pérez\",\"fechaInicio\":\"2026-05-07\",\"fechaFin\":\"2026-05-14\"}"
```

## Cancelar alquiler

```bash
curl -X POST http://localhost:8082/operaciones/cancelar/1
```

---

# Troubleshooting

## Error: Docker Desktop not running

```bash
# Abre Docker Desktop y espera a que esté completamente iniciado
# El indicador debe estar en verde
```

## Error: WSL 2 no habilitado

```bash
# Ejecuta en PowerShell como administrador
wsl --install
wsl --set-default-version 2
```

## Error: Puerto ya en uso

```bash
# Detén los contenedores
docker compose down

# Verifica puertos en uso
netstat -ano | findstr :8080
netstat -ano | findstr :8081
netstat -ano | findstr :8082
```

## Reiniciar Docker Desktop

```bash
# En PowerShell
wsl --shutdown
# Luego reinicia Docker Desktop
```

---

# Beneficios de la Arquitectura

* Separación de responsabilidades
* Escalabilidad horizontal
* Fácil mantenimiento
* Despliegue modular
* Comunicación distribuida
* Preparado para crecimiento empresarial

---

# Conclusión

**rent-car-system** demuestra la implementación práctica de una arquitectura moderna basada en microservicios, integrando múltiples tecnologías del ecosistema Spring para resolver un caso real de negocio.

```
```

