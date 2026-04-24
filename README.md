# Ticked 🎟️

Sistema de gestión de boletería y eventos desarrollado con React + Vite.

## Descripción

Ticked es una plataforma premium para la venta y gestión de entradas a eventos. Permite gestionar eventos, controlar ventas y monitorear la asistencia en tiempo real.

## Roles del sistema

| Rol           | Email                  | Contraseña |
|---------------|------------------------|------------|
| Administrador | admin@ticked.com       |   123456   |
| Organizador   | organizador@ticked.com |   123456   |
| Taquillero    | taquillero@ticked.com  |   123456   |
| Usuario       | usuario@ticked.com     |   123456   |

## Requisitos previos

- Node.js v18 o superior
- npm v9 o superior

## Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/TU_USUARIO/ticked.git
```

2. Entra a la carpeta del proyecto:
```bash
cd ticked
```

3. Instala las dependencias:
```bash
npm install
```

## Ejecución en desarrollo

```bash
npm run dev
```

Abre tu navegador en `http://localhost:5173`

## Construcción para producción

```bash
npm run build
```

## Tecnologías utilizadas

- React 18
- Vite
- React Router DOM

## Pantallas del sistema

- Landing page pública
- Login y Registro
- Dashboard de Administrador
- Gestión de Eventos (Admin)
- Ventas y Ganancias (Admin)
- Generador de Reportes (Admin)
- Gestión de Usuarios (Admin)
- Dashboard de Organizador
- Mis Eventos (Organizador)
- Ventas (Organizador)
- Dashboard de Taquillero
- Escaner de Boletas (Taquillero)
- Mis Boletas (Usuario)
- Eventos (Usuario)