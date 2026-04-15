# FinTrack
Aplicação fullstack de controle financeiro pessoal. O usuário cria uma conta, registra receitas e despesas por categoria e acompanha tudo em um dashboard com gráficos e cotações de câmbio em tempo real.

![Java](https://img.shields.io/badge/Java-17-orange?style=flat-square)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2-brightgreen?style=flat-square)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-336791?style=flat-square)

## Funcionalidades
 
- Cadastro e autenticação com JWT
- Registro de receitas e despesas com categoria e data
- Dashboard com resumo mensal (receitas, despesas, saldo)
- Gráfico de pizza por categoria de despesa
- Gráfico de barras com evolução dos últimos 6 meses
- Cotações em tempo real de USD, EUR e BTC via [AwesomeAPI](https://docs.awesomeapi.com.br)
- Navegação por mês


## Pré-requisitos
 
- [Java 17+](https://adoptium.net)
- [Maven 3.9+](https://maven.apache.org/download.cgi)
- [Node.js 20+](https://nodejs.org)
- [PostgreSQL 17](https://www.postgresql.org/download) instalado e rodando localmente

## Rodando localmente
### 1. Clone o repositório
 
```bash
git clone https://github.com/GabriG07/Fintrack.git
cd fintrack
```

### 2. Configure o banco de dados
 
Com o PostgreSQL rodando, crie o banco:
 
```sql
CREATE DATABASE fintrack;
```

### 3. Configure o backend
 
Edite o arquivo `fintrack-api/src/main/resources/application.properties` com as credenciais do seu PostgreSQL:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/fintrack
spring.datasource.username=postgres
spring.datasource.password=sua_senha
```
> Se o seu PostgreSQL estiver em uma porta diferente (ex: 5433), ajuste a URL.

### 4. Inicie o backend
 
```bash
cd fintrack-api
mvn spring-boot:run
```

A API estará disponível em `http://localhost:8080`. 

### 5. Inicie o frontend
 
Em outro terminal:
 
```bash
cd fintrack-web
npm install
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.
