Este repositório contém o back-end da aplicação, desenvolvido em Node.js, seguindo a arquitetura MVC e uma abordagem de microsserviços com Apache Kafka.
A API é responsável por gerenciar regras de negócio, persistência de dados e a comunicação com o banco de dados, além de permitir a troca de mensagens assíncronas entre serviços.

Arquitetura

O projeto adota o padrão MVC (Model–View–Controller) integrado a uma arquitetura de microsserviços orientada a eventos, promovendo organização, escalabilidade e desacoplamento entre os componentes do sistema.

Models
Responsáveis por definir as entidades da aplicação e realizar a comunicação com o banco de dados por meio do Sequelize.

Controllers
Responsáveis por receber e tratar as requisições HTTP, validar os dados de entrada e retornar as respostas adequadas da API.

Services
Camada onde ficam concentradas as regras de negócio, validações e a lógica de integração com o Kafka, incluindo producers e consumers.

Routes
Responsáveis por mapear os endpoints da aplicação e direcionar as requisições para os controllers correspondentes.

Kafka (Microserviço)
Utilizado para a comunicação assíncrona entre serviços, garantindo maior desacoplamento, escalabilidade e processamento eficiente de eventos.
