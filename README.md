FG-RBAC-NestJS
=================

### Fine-Grained Role-Based Access Control using NestJS + Cerbos

![](https://img.shields.io/badge/NestJS-v11-red?logo=nestjs) ![](https://img.shields.io/badge/Cerbos-Policy--Based-blue) ![](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript) ![](https://img.shields.io/badge/JWT-Authentication-green) ![](https://img.shields.io/badge/License-UNLICENSED-lightgrey)


📌 Overview
-----------

**FG-RBAC-NestJS** demonstrates how to implement **Fine-Grained Role-Based Access Control (RBAC)** in a NestJS application using **Cerbos** as an external policy engine.

Instead of hardcoding permissions inside controllers or services, this project delegates authorization decisions to Cerbos — making the system:

*   ✔️ Scalable
*   ✔️ Policy-driven
*   ✔️ Cleanly separated from business logic
*   ✔️ Production-ready


Architecture
---------------

![](https://raw.githubusercontent.com/cerbos/cerbos/main/docs/modules/ROOT/assets/images/cerbos-architecture.png)

### 🔄 Request Flow

1.  User sends request with JWT
2.  NestJS authenticates user
3.  CerbosGuard intercepts request
4.  Permission check sent to Cerbos
5.  Cerbos evaluates policies
6.  Access granted or denied


✨ Features
----------

**Fine-Grained Authorization**

 - Policy-based access control via Cerbos

**NestJS Guard Integration**

 - Seamless method-level protection

**Custom Decorators**

 - @CheckPermission() for clean access rules

**JWT Authentication**

 - Secure user validation

**Testing Ready**

 - Jest integration included

**Docker Support**

 - Containerized deployment

🛠 Tech Stack
-------------

*   **Framework:** NestJS 11
*   **Authorization:** Cerbos (HTTP & gRPC)
*   **Authentication:** @nestjs/jwt
*   **Language:** TypeScript 5.7+
*   **Testing:** Jest
*   **Package Manager:** pnpm



Getting Started
-----------------

### 1️⃣ Clone Repository
```
git clone https://github.com/Soumay-Sanpui/FG-RBAC-NestJS.git
cd FG-RBAC-NestJS
```
### 2️⃣ Install Dependencies
```
pnpm install
```
### 3️⃣ Start Cerbos

docker run --rm -t \\
  -v $(pwd)/cerbos:/policies \\
  -p 3592:3592 -p 3593:3593 \\
  ghcr.io/cerbos/cerbos:latest server

### 4️⃣ Run Application
```
pnpm start:dev
```
App runs at:
```
http://localhost:3000
```
How Authorization Works
--------------------------

### Using Cerbos Guard
```javascript
@UseGuards(CerbosGuard)
@Get('users/:id')
async getUser(@Param('id') id: string) {
  return this.usersService.findOne(id);
}
```
### Using Permission Decorator
```javascript
@CheckPermission({
  resource: 'user',
  action: 'view'
})
@Get('profile')
async getProfile() {
  return this.usersService.getProfile();
}
```
Configuration
----------------

### cerbos.yaml

server:
  httpUrl: "http://localhost:3593"
  grpcAddress: "localhost:3592"

### .env

CERBOS\_URL=http://localhost:3593
JWT\_SECRET=your-secret-key


🐳 Docker Deployment
--------------------
```
docker build -t fg-rbac-nestjs .
docker run -p 3000:3000 fg-rbac-nestjs
```
Production Checklist
-----------------------

*   ✔ Configure production Cerbos server
*   ✔ Secure environment variables
*   ✔ Enable HTTPS
*   ✔ Configure CORS
*   ✔ Logging & Monitoring
*   ✔ Security audit (npm audit)


Resources
------------

*   [NestJS Documentation](https://docs.nestjs.com)
*   [Cerbos Documentation](https://cerbos.dev)
*   [JWT in NestJS](https://docs.nestjs.com/security/authentication)
