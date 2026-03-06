# Bluequo Fullstack Challenge 🚀

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat&logo=next.js)
![NestJS](https://img.shields.io/badge/NestJS-11-e0234e?style=flat&logo=nestjs)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat&logo=prisma)
![AWS Lambda](https://img.shields.io/badge/AWS_Lambda-Serverless-FF9900?style=flat&logo=aws-lambda)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat&logo=docker)

Este proyecto es la resolución técnica del **Fullstack Challenge** con un enfoque total en la resiliencia de la API (Service-as-Software), arquitectura Serverless Moderna, y protección estricta de variables y sesiones.

## 🏗️ Patrones de Arquitectura Claves

### 1. **Lambdalith (NestJS en AWS Lambda)**
En vez de utilizar docenas de funciones individuales propensas a continuos "Cold Starts", este proyecto envuelve toda la API en un **Monolito Serverless** mediante `@vendia/serverless-express`. 
Esto asegura que la asignación de recursos sea altamente eficiente y las latencias sean ínfimas una vez la Lambda esté "caliente", manteniendo una experiencia local excelente (`npm run start:dev`).

### 2. **Seguridad XSS con HTTP-Only Cookies**
La API almacena el token JWT directamente usando cookies de seguridad estricta (`HTTP-Only`, `SameSite=Lax`). El frontend (**React Server Actions**) nunca almacena el token en `localStorage`, impidiendo el robo por scripts maliciosos. Next.js lee la sesión desde un `Middleware` Edge para redirecciones instantáneas (AuthGating).

### 3. **Resiliencia ante Bloqueos (Cloudflare)**
La ruta crítica `POST /users/import/:id` hace peticiones a la API externa de **ReqRes**. Sin embargo, ReqRes tiene protección bot agresiva por Cloudflare. El servicio se programó para *detectar* este bloqueo HTML e instanciar dinámicamente el usuario a través de un mecanismo **Fallback (Mocking + Prisma Upsert)**. La UI nunca se rompe y el *"Local Persistence is MANDATORY"* se cumple a cabalidad.

---

## 🛠️ Cómo Inicializar el Proyecto Localmente

El proyecto es un Monorepo compuesto por `apps/api` y `apps/web`. A continuación se detallan los pasos para levantar ambos ambientes:

### 1. Iniciar Base de Datos Local (PostgreSQL)
Asegúrese de tener Docker Desktop o Colima corriendo. Ejecutar en la raíz del proyecto para crear un container ligero para postgresql:
```bash
docker-compose up -d
```

### 2. Inicializar la API (NestJS Backend)
Abre un terminal en la ubicación base y escribe:
```bash
cd apps/api
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```
*La API estará escuchando en `http://localhost:3001`.*

### 3. Inicializar el Dashboard (Next.js Frontend)
Abre un terminal diferente en la ubicación base y escribe:
```bash
cd apps/web
npm install
npm run dev
```
*El Frontend estará vivo en `http://localhost:3000`.*

---

## 🧪 Testing Automatizado & Calidad de Código
* **Backend:** Posee filtros globales `ExceptionsFilter` eliminando fugas de `stack-trace`. Integra unit-tests con **Jest** para validar la caída del proxy híbrido de ReqRes y los Guardias JWT de forma rigurosa (`apps/api/src/users.service.spec.ts`). Ejecución: `npm run test` (en api/)
* **Frontend:** Evaluado mediante **Vitest** enfocado en unit tests para sus flujos de acciones controladas Server-side. Ejecución: `npm run test` (en web/).

---

## ☁️ Pasos Para Despliegue Producción en AWS (Severless Framework)
Dado que el código es AWS Lambda Ready, el despliegue a la nube no requiere modificar scripts, simplemente el CLI.
1. Tener credenciales IAM configuradas (`aws configure`).
2. Moverse al API `cd apps/api`.
3. Instalar framework: `npm install -g serverless`.
4. Ordenar compilación con `npm run build`.
5. Levantar infraestructura Serverless: `serverless deploy`.

La terminal le entregará el API Endpoint Root en vivo, permitiendo conectarse a la nube instantáneamente.
