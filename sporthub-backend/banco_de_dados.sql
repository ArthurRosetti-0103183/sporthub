CREATE DATABASE IF NOT EXISTS sporthub;
USE sporthub;

CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS modalidades (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT
);

CREATE TABLE IF NOT EXISTS treinos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    modalidade VARCHAR(100) NOT NULL,
    data DATE NOT NULL,
    duracao INT NOT NULL, -- duração em minutos
    observacoes TEXT,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Inserir modalidades iniciais
INSERT INTO modalidades (nome, descricao) VALUES 
('Futebol', 'Esporte coletivo jogado com os pés.'),
('Basquete', 'Esporte coletivo jogado com as mãos e cesta.'),
('Vôlei', 'Esporte jogado com as mãos em uma quadra dividida por rede.'),
('Corrida', 'Atividade física de deslocamento rápido a pé.'),
('Academia', 'Treinamento de força e hipertrofia com pesos.');
