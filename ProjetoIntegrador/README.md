# Boteco Dona Dica

Site institucional do Boteco Dona Dica, com páginas de apresentação, cardápio e reservas.

## Tecnologias

- HTML5 e CSS3
- JavaScript
- Node.js e Express
- MySQL

## Estrutura

```text
ProjetoIntegrador/
├── PI/
│   ├── CSS/
│   ├── IMAGE/
│   ├── JS/
│   ├── banco.sql
│   ├── index.html
│   ├── cardapio.html
│   └── reserva.html
├── .env.example
├── .gitignore
├── BN.js
├── index.js
├── package-lock.json
├── package.json
└── README.md
```

## Requisitos

- Node.js 22 ou superior
- MySQL 8 ou compatível
- npm

## Como executar localmente

1. Clone o repositório:

   ```bash
   git clone https://github.com/phzzxy/ProjetoIntegrador.git
   cd ProjetoIntegrador
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie o banco e as tabelas executando `PI/banco.sql` no MySQL.

4. Crie seu arquivo `.env` com base no exemplo:

   ```bash
   cp .env.example .env
   ```

   No Windows, também é possível copiar `.env.example`, renomear para `.env` e preencher os dados do seu MySQL.

5. Edite o `.env` com as configurações do seu banco:

   ```env
   PORT=8080
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=sua_senha
   DB_NAME=picardapio
   ```

6. Inicie o servidor:

   ```bash
   npm start
   ```

7. Acesse `http://localhost:8080`.

Para desenvolvimento, use `npm run dev`.

## API

- `GET /api/health`: verifica se a API está no ar.
- `GET /api/reservas`: lista as reservas.
- `POST /api/reservas`: cria uma reserva.
- `DELETE /api/reservas/:id`: exclui uma reserva.
- `GET /produtos`: lista os produtos.
- `POST /produtos`: cadastra um produto.
- `DELETE /produtos/:id`: exclui um produto.

## Publicação

O GitHub é usado para hospedar o código-fonte. Como este projeto utiliza Node.js e MySQL, o sistema completo precisa ser publicado em uma hospedagem que execute aplicações Node.js e ofereça acesso a um banco MySQL.

O GitHub Pages hospeda apenas arquivos estáticos e, sozinho, não executa o servidor Express nem o banco de dados. Nesse caso, as páginas podem ser exibidas, mas o envio de reservas não funcionará sem uma API hospedada separadamente.

## Segurança

- Não envie o arquivo `.env` ao GitHub.
- Configure as variáveis `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` e `DB_NAME` na hospedagem.
- O arquivo `.env.example` contém apenas nomes de variáveis e valores ilustrativos.
