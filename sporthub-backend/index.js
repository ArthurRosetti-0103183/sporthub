const express = require('express');
const cors = require('cors');
const db = require('./db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = 'sporthub_secret_key_123';

// --- MIDDLEWARE DE AUTENTICAÇÃO ---
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (token == null) return res.status(401).json({ error: 'Token não fornecido' });

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Token inválido' });
        req.user = user;
        next();
    });
}

// --- ROTAS DE AUTENTICAÇÃO ---

// Login
app.post('/api/auth/login', (req, res) => {
    const { email, senha } = req.body;
    db.get('SELECT * FROM usuarios WHERE email = ?', [email], (err, user) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });

        const passwordIsValid = bcrypt.compareSync(senha, user.senha);
        if (!passwordIsValid) return res.status(401).json({ error: 'Senha inválida' });

        const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '24h' });
        res.status(200).json({ auth: true, token: token, user: { id: user.id, nome: user.nome, email: user.email } });
    });
});

// Cadastro
app.post('/api/auth/register', (req, res) => {
    const { nome, email, senha } = req.body;
    const hashedPassword = bcrypt.hashSync(senha, 8);

    db.run('INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)', [nome, email, hashedPassword], function(err) {
        if (err) return res.status(500).json({ error: 'Erro ao cadastrar usuário. Email pode já estar em uso.' });
        res.status(201).json({ message: 'Usuário criado com sucesso', id: this.lastID });
    });
});

// Recuperar senha (mock)
app.post('/api/auth/recuperar-senha', (req, res) => {
    const { email } = req.body;
    db.get('SELECT * FROM usuarios WHERE email = ?', [email], (err, user) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });

        // Aqui seria enviado um email real. Para este projeto, apenas retornamos sucesso.
        res.status(200).json({ message: 'Instruções de recuperação enviadas para o email.' });
    });
});


// --- ROTAS DE USUÁRIO ---

// Obter perfil
app.get('/api/usuarios/perfil', authenticateToken, (req, res) => {
    db.get('SELECT id, nome, email FROM usuarios WHERE id = ?', [req.user.id], (err, user) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(user);
    });
});

// Atualizar perfil
app.put('/api/usuarios/perfil', authenticateToken, (req, res) => {
    const { nome, email } = req.body;
    db.run('UPDATE usuarios SET nome = ?, email = ? WHERE id = ?', [nome, email, req.user.id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: 'Perfil atualizado com sucesso' });
    });
});


// --- ROTAS DE MODALIDADES ---

// Listar modalidades
app.get('/api/modalidades', authenticateToken, (req, res) => {
    db.all('SELECT * FROM modalidades', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(rows);
    });
});


// --- ROTAS DE TREINOS ---

// Inserir treino
app.post('/api/treinos', authenticateToken, (req, res) => {
    const { modalidade, data, duracao, observacoes } = req.body;
    db.run('INSERT INTO treinos (usuario_id, modalidade, data, duracao, observacoes) VALUES (?, ?, ?, ?, ?)', 
        [req.user.id, modalidade, data, duracao, observacoes], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Treino inserido com sucesso', id: this.lastID });
    });
});

// Listar treinos do usuário
app.get('/api/treinos', authenticateToken, (req, res) => {
    db.all('SELECT * FROM treinos WHERE usuario_id = ? ORDER BY data DESC', [req.user.id], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(rows);
    });
});

// Obter estatísticas (Dashboard)
app.get('/api/treinos/estatisticas', authenticateToken, (req, res) => {
    const query = `
        SELECT 
            COUNT(id) as total_treinos,
            SUM(duracao) as total_minutos,
            COUNT(DISTINCT modalidade) as total_modalidades
        FROM treinos 
        WHERE usuario_id = ?
    `;
    db.get(query, [req.user.id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(row);
    });
});

// Obter dados para o gráfico de evolução
app.get('/api/treinos/evolucao', authenticateToken, (req, res) => {
    // Retorna a soma de duração por modalidade para o gráfico
    const query = `
        SELECT modalidade, SUM(duracao) as total_duracao
        FROM treinos
        WHERE usuario_id = ?
        GROUP BY modalidade
    `;
    db.all(query, [req.user.id], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(rows);
    });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
