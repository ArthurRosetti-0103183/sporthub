# SportHub

SportHub é um aplicativo de gerenciamento esportivo, desenvolvido com **Ionic + Angular** no frontend e **Node.js + Express + SQLite** no backend. O aplicativo permite acompanhar treinos, modalidades e desempenho esportivo pessoal.

## 🚀 Tecnologias

### Frontend
- Angular 19+
- Ionic Framework 8+
- Chart.js (Gráficos)
- Capacitor (Para geração de builds Mobile)

### Backend
- Node.js
- Express
- SQLite (Para facilitar execução local sem precisar instalar MySQL. O script SQL para MySQL também foi fornecido).
- JSON Web Token (Autenticação)
- BcryptJS (Criptografia de senha)

## 📋 Pré-requisitos
- Node.js (v18 ou superior) instalado
- NPM (gerenciador de pacotes)
- Ionic CLI (`npm install -g @ionic/cli`)

## ⚙️ Instalação e Execução

### 1. Backend (API e Banco de Dados)
O backend usa SQLite por padrão para simplificar os testes e avaliação, criando o banco automaticamente no primeiro uso.

```bash
cd sporthub-backend
npm install
node index.js
```
O servidor estará rodando em `http://localhost:3000`.

### 2. Frontend (Aplicativo Ionic)
Em outro terminal, acesse a pasta do app e inicie:

```bash
cd sporthub
npm install
ionic serve
```
O aplicativo abrirá no navegador em `http://localhost:8100`.

## 🗄️ Banco de Dados (MySQL)
Caso deseje utilizar MySQL em vez de SQLite, o arquivo `banco_de_dados.sql` está disponível na pasta `sporthub-backend` com a estrutura completa das tabelas necessárias e as modalidades iniciais.

## 📱 Telas Desenvolvidas
1. **Login:** Acesso seguro com JWT.
2. **Cadastro e Recuperação:** Criação de usuário e tela de esqueceu a senha (simulada).
3. **Home (Dashboard):** Resumo dos treinos e estatísticas gerais.
4. **Perfil:** Visualizar e editar informações do usuário.
5. **Modalidades:** Lista das modalidades esportivas disponíveis.
6. **Treinos:** Lista de treinos e formulário para cadastro de novo treino.
7. **Desempenho:** Gráfico visual (Chart.js) da evolução dos treinos por modalidade.

## ✨ Diferenciais Implementados
- **Gráficos:** Uso do Chart.js para visualização de desempenho.
- **Autenticação:** Persistência de login usando localStorage e JWT Guards no Angular.
- **Feedback Visual:** Toasts para mensagens de erro/sucesso e Loading em requisições.
- **Validação:** Reactive Forms com validações de campos obrigatórios, formato de email, etc.
- **Acessibilidade:** Cores com contraste adequado, labels semânticos, navegação fácil.
- **Tema:** Dark mode automático dependendo do sistema (recurso do Ionic) e cores esportivas (Verde neon, Preto, Cinza).
