📦 Sistema Achados e Perdidos

Projeto desenvolvido para auxiliar no gerenciamento de objetos perdidos e encontrados, permitindo cadastrar, visualizar e organizar itens de forma prática e intuitiva.

A aplicação foi construída utilizando JavaScript, HTML e CSS, com persistência de dados feita através do Sequelize, responsável pela comunicação entre a aplicação e o banco de dados.

🚀 Tecnologias Utilizadas
Front-end
HTML5
CSS3
JavaScript
Back-end
Node.js
Express.js
Banco de Dados
Sequelize (ORM)
MySQL/PostgreSQL (compatível)
📋 Funcionalidades
Cadastro de objetos perdidos
Cadastro de objetos encontrados
Listagem de itens cadastrados
Organização das informações
Armazenamento persistente em banco de dados
Integração utilizando Sequelize
🗄️ Sobre o Sequelize

O projeto utiliza o ORM Sequelize para facilitar a manipulação do banco de dados utilizando JavaScript.

Com o Sequelize é possível:

Criar tabelas
Inserir dados
Atualizar registros
Realizar consultas
Excluir informações
⚠️ Requisitos

Antes de iniciar o projeto, é necessário possuir instalado:

Node.js
npm
Banco de dados (MySQL ou PostgreSQL)
Sequelize
🔧 Instalação do Projeto
1️⃣ Clone o repositório
git clone https://github.com/JoalissonAraujo/Projeto_AchadosePerdidos.git
2️⃣ Entre na pasta do projeto
cd achados-e-perdidos
3️⃣ Instale as dependências
npm install
🗃️ Configuração do Banco de Dados
Instalar Sequelize
npm install sequelize
Instalar o driver do banco
Para MySQL
npm install mysql2
Para PostgreSQL
npm install pg pg-hstore
⚙️ Configuração do Sequelize

Crie um arquivo de configuração contendo os dados do banco:

const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('nome_do_banco', 'usuario', 'senha', {
    host: 'localhost',
    dialect: 'mysql'
});

module.exports = sequelize;
▶️ Executando o Projeto

Inicie o servidor utilizando:

npm start

Ou:

node app.js
📁 Estrutura do Projeto
📦 achados-e-perdidos
 ┣ 📂 public
 ┃ ┣ 📂 css
 ┃ ┣ 📂 js
 ┃ ┗ 📂 images
 ┣ 📂 views
 ┣ 📂 routes
 ┣ 📂 models
 ┣ 📂 database
 ┣ 📂 controllers
 ┣ 📜 app.js
 ┣ 📜 package.json
 ┗ 📜 README.md
💡 Objetivo do Projeto

O sistema foi desenvolvido com foco em:

Aprendizado de desenvolvimento web
Integração com banco de dados
Utilização de ORM
Organização de aplicações em Node.js
🔮 Melhorias Futuras
Planejamentos futuros do projeto:
Implementação completa utilizando Docker
Transformação em aplicação de servidor dedicada
Deploy em ambiente Linux
Sistema de login e autenticação
Painel administrativo
Upload de imagens dos objetos
Sistema de busca avançada
API REST
Responsividade mobile
Notificações em tempo real
🐳 Futuro Suporte com Docker

Existe o planejamento de adaptar futuramente o sistema para utilização com Docker, facilitando:

Deploy
Escalabilidade
Configuração do ambiente
Execução em servidores Linux
Distribuição da aplicação
👨‍💻 Autor

Desenvolvido por Joalisson Duarte Araújo.

📄 Licença

Este projeto possui finalidade educacional e de aprendizado.
