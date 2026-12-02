Clnica Veterinria dev web

Projeto acadêmico  Sistema desenvolvido como parte das atividades avaliativas da disciplina de Desenvolvimento Web.

Sistema Web de Gerenciamento de Clínica Veterinária

Sobre o projeto

O Sistema Web de Gerenciamento de Clínica Veterinária é uma aplicação desenvolvida para facilitar a organização e o gerenciamento das atividades de uma clínica veterinária.

O sistema permite o cadastro e gerenciamento de tutores e animais, além de possuir uma estrutura preparada para futuras funcionalidades, como gerenciamento de consultas, veterinários, serviços, prontuários e pagamentos.

Este projeto foi desenvolvido como atividade da disciplina de **Desenvolvimento Web**.

Tecnologias utilizadas

- HTML5: estrutura das páginas.
- CSS3: estilização da aplicação.
- JavaScript: funcionalidades e interatividade.
- Node.js: ambiente de execução do backend.
- Express: criação do servidor e gerenciamento das rotas.
- Sequelize: ORM utilizado para comunicação com o banco de dados.
- SQLite: banco de dados utilizado para armazenar as informações.
- Bootstrap: framework utilizado na construção das interfaces.

Funcionalidades implementadas

- Cadastro de tutores.
- Listagem de tutores.
- Edição de dados dos tutores.
- Exclusão de tutores.
- Cadastro de animais.
- Listagem de animais.
- Edição de dados dos animais.
- Exclusão de animais.
- Associação entre tutores e animais.

Banco de dados

O projeto utiliza o SQLite como sistema de gerenciamento de banco de dados.

A comunicação entre a aplicação e o banco é realizada por meio do Sequelize, responsável pela criação dos models e dos relacionamentos entre as tabelas.

O sistema possui oito models principais:

1. Usuário
2. Tutor
3. Animal
4. Veterinário
5. Consulta
6. Serviço
7. Prontuário
8. Pagamento

Também são utilizados relacionamentos 1:1, 1:N e N:N, incluindo a tabela intermediária ConsultaServico.

Integrantes

- Arthur Feliciano
- José Guilherme
- Eitor Torres

Disciplina

Desenvolvimento Web
