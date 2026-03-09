# StudyManager RESTful API
#### Aluno: Braion D'Lucca Silva Carvalho | Matrícula: 2321753

Este projeto foi desenvolvido para a atividade prática de estudo de APIs RESTful com persistência de dados, utilizando ORM e princípios de Clean Code.


## Tecnologias Utilizadas:
- <b>NodeJS</b> (v22.15.1): Ambiente de execução JavaScript;
- <b>Express</b> (v5.2.1): Framework para criação de API;
- <b>Prisma</b> (v7.4.2): ORM moderno para JavaScript/TypeScript;
- <b>MySQL</b> (Ver 8.0.41): Banco de dados relacional.


## Funcionalidades Implementadas
✅ CRUD completo de usuários (users) e cursos (enrollments); <br>
✅ Operações REST com ORM (Prisma); <br>
✅ Tratamento de erros; <br>
✅ Listagem de usuário trazendo cursos matriculados; <br>
✅ Persistência de dados (MySQL). <br>

## Organização de Pastas

- `prisma`: Armazena esquemas (models) das entidades do banco de dados, e `migrations`.

- `src/routes`: Responsável pela definição das rotas da API.

- `src/controllers`: Responsável por interagir com as requisições HTTP;

- `src/services`: Responsável por validar regras de negócio e tratar erros;

- `src/repository`: Responsável pela manipulação de dados através do Prisma.

- `src/database`: Responsável pela conexão com o banco de dados MySQL, através do `adapter`.

## Instalação

1. Clone este repositório:

    ```
    git clone https://github.com/BraionDLucca/crud-clean-code
    ```
<br>

2. Acesse a pasta raiz do projeto com:

    ```
    cd crud-clean-code
    ```
<br>

3. Instale as dependências necessárias com:

    ```
    npm install
    ```
<br>

4. Crie um schema MySQL vazio pelo MySQL Workbench ou MySQL Command Line Client.

    ```
    CREATE DATABASE nome_do_banco;
    ```
<br>

5. Crie um arquivo `.env` na raiz do projeto com a seguinte estrutura:

    ```
    DATABASE_URL="mysql://username:password@localhost:3306/mydb"

    DATABASE_USER="username"
    DATABASE_PASSWORD="password"
    DATABASE_NAME="mydb"
    DATABASE_HOST="localhost"
    DATABASE_PORT=3306
    ```
    Substitua os placeholders com suas credenciais (incluindo no URL de conexão com o banco):
    
    
    - `username`: Seu usuário MySQL;
    - `password`: Sua senha MySQL;
    - `mydb`: Nome do seu banco de dados;
    - `localhost`: Host do seu banco de dados;
    - `3306`: Porta do seu banco de dados.

<br>

6. Sincronize o `prisma/schema.prisma` com o banco para criar as tabelas:

    ```
    npx prisma db push
    ```
<br>

7. Gere o Prisma Client com:
    
    ```
    npx prisma generate
    ```

## Execução

- Execute o comando:

    ```
    npx run src/server.js
    ```