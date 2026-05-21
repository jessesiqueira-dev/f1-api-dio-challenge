# F1 API - Desafio de Código DIO

Este projeto é uma entrega de desafio de código para a **Formação Node.js da DIO**.

O objetivo foi criar uma API minimalista utilizando **Node.js**, **TypeScript** e o framework **Fastify**, baseando-se em um boilerplate de projeto moderno.

## Funcionalidades

A API permite listar equipes e pilotos de Fórmula 1 através de endpoints `GET`.

- `GET /teams`: Lista todas as equipes.
- `GET /teams/:id`: Busca uma equipe específica.
- `GET /drivers`: Lista todos os pilotos.
- `GET /drivers/:id`: Busca um piloto específico.

## Como rodar o projeto

1. **Instalar dependências**:
   ```bash
   npm install
   ```

2. **Rodar em modo de desenvolvimento**:
   ```bash
   npm run start:dev
   ```

3. **Compilar e rodar**:
   ```bash
   npm run build
   npm run start
   ```
