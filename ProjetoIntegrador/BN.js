import mysql from 'mysql2/promise';

const obrigatorias = ['DB_HOST', 'DB_USER', 'DB_NAME'];
const ausentes = obrigatorias.filter((chave) => !process.env[chave]);

if (ausentes.length) {
    throw new Error(
        `Configure as variáveis de ambiente obrigatórias: ${ausentes.join(', ')}. ` +
        'Consulte o arquivo .env.example.'
    );
}

const conexao = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export default conexao;
