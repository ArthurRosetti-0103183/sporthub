const fs = require('fs');
const path = require('path');

const dbPath = path.resolve(__dirname, 'sporthub.json');

// Initial state
let data = {
    usuarios: [],
    modalidades: [
        { id: 1, nome: 'Futebol', descricao: 'Esporte coletivo jogado com os pés.' },
        { id: 2, nome: 'Basquete', descricao: 'Esporte coletivo jogado com as mãos e cesta.' },
        { id: 3, nome: 'Vôlei', descricao: 'Esporte jogado com as mãos em uma quadra dividida por rede.' },
        { id: 4, nome: 'Corrida', descricao: 'Atividade física de deslocamento rápido a pé.' },
        { id: 5, nome: 'Academia', descricao: 'Treinamento de força e hipertrofia com pesos.' }
    ],
    treinos: []
};

// Load from file if exists
if (fs.existsSync(dbPath)) {
    data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
} else {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

function saveDB() {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

let userCounter = data.usuarios.length > 0 ? Math.max(...data.usuarios.map(u => u.id)) + 1 : 1;
let treinoCounter = data.treinos.length > 0 ? Math.max(...data.treinos.map(t => t.id)) + 1 : 1;

const db = {
    serialize: (cb) => cb(),
    run: function(query, params, cb) {
        if (typeof params === 'function') {
            cb = params;
            params = [];
        }
        query = query.toLowerCase();
        
        if (query.startsWith('insert into usuarios')) {
            const newUser = { id: userCounter++, nome: params[0], email: params[1], senha: params[2] };
            data.usuarios.push(newUser);
            saveDB();
            if (cb) cb.call({ lastID: newUser.id }, null);
            return;
        }
        
        if (query.startsWith('insert into treinos')) {
            const newTreino = { id: treinoCounter++, usuario_id: params[0], modalidade: params[1], data: params[2], duracao: params[3], observacoes: params[4] };
            data.treinos.push(newTreino);
            saveDB();
            if (cb) cb.call({ lastID: newTreino.id }, null);
            return;
        }

        if (query.startsWith('update usuarios')) {
            const user = data.usuarios.find(u => u.id === params[2]);
            if (user) {
                user.nome = params[0];
                user.email = params[1];
                saveDB();
            }
            if (cb) cb.call(this, null);
            return;
        }
        
        // Ignorar creates e outras operacoes
        if (cb) cb.call(this, null);
    },
    get: function(query, params, cb) {
        if (typeof params === 'function') {
            cb = params;
            params = [];
        }
        query = query.toLowerCase();

        if (query.includes('count(*) as count from modalidades')) {
            return cb(null, { count: data.modalidades.length });
        }

        if (query.includes('from usuarios where email = ?')) {
            const user = data.usuarios.find(u => u.email === params[0]);
            return cb(null, user || null);
        }

        if (query.includes('from usuarios where id = ?')) {
            const user = data.usuarios.find(u => u.id === params[0]);
            return cb(null, user || null);
        }

        if (query.includes('count(id) as total_treinos')) {
            const userTreinos = data.treinos.filter(t => t.usuario_id === params[0]);
            const total_treinos = userTreinos.length;
            const total_minutos = userTreinos.reduce((sum, t) => sum + parseInt(t.duracao), 0);
            const total_modalidades = new Set(userTreinos.map(t => t.modalidade)).size;
            return cb(null, { total_treinos, total_minutos, total_modalidades });
        }

        cb(null, null);
    },
    all: function(query, params, cb) {
        if (typeof params === 'function') {
            cb = params;
            params = [];
        }
        query = query.toLowerCase();

        if (query.includes('from modalidades')) {
            return cb(null, data.modalidades);
        }

        if (query.includes('from treinos where usuario_id = ? order by data desc')) {
            const userTreinos = data.treinos.filter(t => t.usuario_id === params[0]);
            // Sort by data desc
            userTreinos.sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime());
            return cb(null, userTreinos);
        }

        if (query.includes('group by modalidade')) {
            // Evolucao
            const userTreinos = data.treinos.filter(t => t.usuario_id === params[0]);
            const groups = {};
            for (const t of userTreinos) {
                if (!groups[t.modalidade]) groups[t.modalidade] = 0;
                groups[t.modalidade] += parseInt(t.duracao);
            }
            const res = Object.keys(groups).map(mod => ({ modalidade: mod, total_duracao: groups[mod] }));
            return cb(null, res);
        }

        cb(null, []);
    },
    prepare: function() {
        return {
            run: () => {},
            finalize: () => {}
        };
    }
};

console.log('Conectado ao banco de dados JSON Fake (fallback para evitar erro de build native do sqlite3).');

module.exports = db;
