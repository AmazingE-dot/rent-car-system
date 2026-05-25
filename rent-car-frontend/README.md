# rent-car-frontend

Frontend Angular para el sistema de alquiler de vehículos. Interfaz moderna y responsiva que se comunica con el backend a través del Gateway.

---

## Autor

Carlos Eduardo León Bedoya

## Universidad

UNIR

## Materia

Desarrollo de Aplicaciones Web

---

## Descripción

**rent-car-frontend** es una aplicación Angular que proporciona una interfaz de usuario moderna y responsiva para el sistema de alquiler de vehículos. Se comunica exclusivamente con el Gateway del backend para mantener la arquitectura de microservicios.

### Funcionalidades

- **Dashboard** - Estadísticas en tiempo real, últimos vehículos y operaciones
- **CRUD Vehículos** - Crear, editar, eliminar y buscar vehículos
- **Formulario de Alquiler** - Registro de nuevos alquileres con cálculo automático de costos
- **Historial de Operaciones** - Listado de operaciones con filtro por estado
- **Cancelación de Alquileres** - Cancelar operaciones activas
- **Búsqueda y Filtrado** - Por marca, modelo y disponibilidad
- **Diseño Responsivo** - Optimizado para desktop, adaptable a móviles

---

## Arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                    Angular Frontend                          │
│                    (Puerto 4200)                             │
│                                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │Dashboard │  │Vehículos │  │Operaciones│  │  Navbar  │    │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘    │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                    Services                          │   │
│  │         VehiculoService / OperacionService           │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP (proxy /api/*)
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  Gateway Server (:8080)                      │
│              (Backend Microservicios)                        │
└─────────────────────────────────────────────────────────────┘
```

---

## Tecnologías Utilizadas

- **Angular 18** - Framework frontend
- **Angular Material 18** - Componentes UI
- **TypeScript 5** - Lenguaje de programación
- **RxJS** - Programación reactiva
- **SCSS** - Preprocesador CSS
- **Nginx** - Servidor web para producción
- **Docker** - Containerización

---

## Estructura del Proyecto

```
rent-car-frontend/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── models/
│   │   │   │   ├── vehiculo.model.ts
│   │   │   │   └── operacion.model.ts
│   │   │   └── services/
│   │   │       ├── vehiculo.service.ts
│   │   │       └── operacion.service.ts
│   │   ├── shared/
│   │   │   └── components/
│   │   │       ├── navbar/
│   │   │       └── confirm-dialog/
│   │   ├── features/
│   │   │   ├── dashboard/
│   │   │   ├── vehiculos/
│   │   │   │   ├── vehiculo-list/
│   │   │   │   └── vehiculo-form/
│   │   │   └── operaciones/
│   │   │       ├── operacion-list/
│   │   │       └── operacion-form/
│   │   ├── app.component.ts
│   │   ├── app.routes.ts
│   │   └── app.config.ts
│   ├── styles.scss
│   └── index.html
├── Dockerfile
├── nginx.conf
├── proxy.conf.json
├── angular.json
├── package.json
└── tsconfig.json
```

---

## Componentes

### Dashboard (`/`)
- Cards con estadísticas (total vehículos, disponibles, alquileres activos)
- Tabla con últimos vehículos agregados
- Tabla con últimas operaciones

### Vehículos (`/vehiculos`)
- Tabla con paginación y ordenamiento
- Filtros por disponibilidad
- Búsqueda por marca/modelo
- Acciones: editar, eliminar, alquilar

### Nuevo/Editar Vehículo (`/vehiculos/nuevo`, `/vehiculos/editar/:id`)
- Formulario reactivo con validaciones
- Campos: marca, modelo, placa, precio/día, disponibilidad

### Operaciones (`/operaciones`)
- Historial de todas las operaciones
- Filtro por estado (activas, canceladas, completadas)
- Botón cancelar para operaciones activas

### Nuevo Alquiler (`/operaciones/alquilar`)
- Selección de vehículo disponible
- Datos del cliente
- Selector de fechas inicio/fin
- Cálculo automático de días y precio total

---

## Ejecución

### Requisitos

- Node.js 18+ (recomendado: 22)
- npm 9+
- Angular CLI 18

### Instalación

```bash
cd rent-car-frontend
npm install
```

### Desarrollo

```bash
ng serve
```

Abrir http://localhost:4200. El proxy redirige automáticamente las peticiones `/api/*` al Gateway en `http://localhost:8080`.

### Producción (Docker)

```bash
docker compose up --build
```

El frontend estará disponible en http://localhost:4200.

---

## Docker

### Dockerfile

Multi-stage build:
1. **Stage 1** - Node.js para compilar Angular
2. **Stage 2** - Nginx para servir la aplicación

### nginx.conf

- Proxy `/api/*` → Gateway (`http://gateway-server:8080`)
- SPA routing → `index.html`
- Compresión Gzip habilitada
- Cache de assets estáticos

### Variables de Entorno

No requiere variables de entorno. La configuración del proxy se realiza en `nginx.conf`.

---

## Comunicación con Backend

El frontend se comunica exclusivamente a través del Gateway:

| Servicio | Endpoint | Método | Descripción |
|----------|----------|--------|-------------|
| Vehículos | `/api/vehiculos` | GET | Listar vehículos |
| Vehículos | `/api/vehiculos` | POST | Crear vehículo |
| Vehículos | `/api/vehiculos/:id` | PUT | Editar vehículo |
| Vehículos | `/api/vehiculos/:id` | DELETE | Eliminar vehículo |
| Vehículos | `/api/vehiculos/marca/:marca` | GET | Buscar por marca |
| Vehículos | `/api/vehiculos/modelo/:modelo` | GET | Buscar por modelo |
| Vehículos | `/api/vehiculos/disponible/:bool` | GET | Filtrar por disponibilidad |
| Operaciones | `/api/operaciones` | GET | Listar operaciones |
| Operaciones | `/api/operaciones/alquilar` | POST | Crear alquiler |
| Operaciones | `/api/operaciones/cancelar/:id` | POST | Cancelar operación |

---

## Paleta de Colores

```scss
--primary: #1a1a2e      // Azul oscuro (sidebar, encabezados)
--accent: #e94560       // Rojo/naranja (acentos, iconos)
--background: #f5f5f5   // Gris claro (fondo)
--surface: #ffffff      // Blanco (cards, formularios)
--success: #27ae60      // Verde (disponible, éxitos)
--error: #e74c3c        // Rojo (errores, cancelaciones)
```

---

## Troubleshooting

### Error: CORS en desarrollo

El proxy `proxy.conf.json` maneja automáticamente las peticiones al Gateway. Asegúrate de que el backend esté corriendo en el puerto 8080.

### Error: No se cargan los vehículos

Verifica que el Gateway y los microservicios estén corriendo:
```bash
docker ps
```

### Error: npm install falla

```bash
# Limpiar caché
npm cache clean --force

# Eliminar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install
```

---

## Capturas de Pantalla

### Dashboard
- Estadísticas en tiempo real
- Últimos vehículos y operaciones

### Vehículos
- Tabla CRUD con filtros
- Formulario con validaciones

### Operaciones
- Historial con estados
- Formulario de alquiler con cálculo automático

---

## Conclusión

**rent-car-frontend** proporciona una interfaz moderna y responsiva para el sistema de alquiler de vehículos, integrándose perfectamente con la arquitectura de microservicios del backend a través del Gateway.
