import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import conexao from './BN.js';

const app = express();
const porta = Number(process.env.PORT) || 8080;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pastaPublica = path.join(__dirname, 'PI');

app.use(cors());
app.use(express.json({ limit: '10kb' }));
app.use(express.static(pastaPublica));

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', mensagem: 'API do Boteco Dona Dica funcionando.' });
});

app.get('/api/reservas', async (req, res) => {
    try {
        const [reservas] = await conexao.query(
            'SELECT * FROM reservas ORDER BY id DESC'
        );
        res.json(reservas);
    } catch (erro) {
        console.error('Erro ao buscar reservas:', erro.message);
        res.status(500).json({ mensagem: 'Erro ao buscar reservas.' });
    }
});

app.post('/api/reservas', async (req, res) => {
    try {
        const { nome, data_reserva, horario, pessoas, observacoes = '' } = req.body;

        if (
            typeof nome !== 'string' || !nome.trim() ||
            !data_reserva || !horario ||
            pessoas === undefined || pessoas === null || String(pessoas).trim() === ''
        ) {
            return res.status(400).json({
                mensagem: 'Preencha todos os campos obrigatórios da reserva.'
            });
        }

        const sql = `
            INSERT INTO reservas (nome, data_reserva, horario, pessoas, observacoes)
            VALUES (?, ?, ?, ?, ?)
        `;

        const [resultado] = await conexao.execute(sql, [
            nome.trim(),
            data_reserva,
            String(horario).trim(),
            String(pessoas).trim(),
            typeof observacoes === 'string' ? observacoes.trim() : ''
        ]);

        res.status(201).json({
            mensagem: 'Reserva realizada com sucesso!',
            id: resultado.insertId
        });
    } catch (erro) {
        console.error('Erro ao salvar reserva:', erro.message);
        res.status(500).json({ mensagem: 'Erro ao salvar reserva.' });
    }
});

app.delete('/api/reservas/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\\d*$/.test(id)) {
            return res.status(400).json({ mensagem: 'ID inválido.' });
        }

        const [resultado] = await conexao.execute(
            'DELETE FROM reservas WHERE id = ?',
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensagem: 'Reserva não encontrada.' });
        }

        res.json({ mensagem: 'Reserva excluída com sucesso.' });
    } catch (erro) {
        console.error('Erro ao excluir reserva:', erro.message);
        res.status(500).json({ mensagem: 'Erro ao excluir reserva.' });
    }
});

app.get('/produtos', async (req, res) => {
    try {
        const [produtos] = await conexao.query(
            'SELECT * FROM produtos ORDER BY id DESC'
        );
        res.json(produtos);
    } catch (erro) {
        console.error('Erro ao buscar produtos:', erro.message);
        res.status(500).json({ mensagem: 'Erro ao buscar produtos.' });
    }
});

app.post('/produtos', async (req, res) => {
    try {
        const { nome, descricao, preco, categoria } = req.body;
        const valor = Number(preco);

        if (
            typeof nome !== 'string' || !nome.trim() ||
            typeof descricao !== 'string' || !descricao.trim() ||
            typeof categoria !== 'string' || !categoria.trim() ||
            preco === undefined || !Number.isFinite(valor) || valor < 0
        ) {
            return res.status(400).json({ mensagem: 'Preencha os dados corretamente.' });
        }

        const [resultado] = await conexao.execute(
            'INSERT INTO produtos (nome, descricao, preco, categoria) VALUES (?, ?, ?, ?)',
            [nome.trim(), descricao.trim(), valor, categoria.trim()]
        );

        res.status(201).json({
            mensagem: 'Produto cadastrado com sucesso.',
            id: resultado.insertId
        });
    } catch (erro) {
        console.error('Erro ao cadastrar produto:', erro.message);
        res.status(500).json({ mensagem: 'Erro ao cadastrar produto.' });
    }
});

app.delete('/produtos/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\\d*$/.test(id)) {
            return res.status(400).json({ mensagem: 'ID inválido.' });
        }

        const [resultado] = await conexao.execute(
            'DELETE FROM produtos WHERE id = ?',
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensagem: 'Produto não encontrado.' });
        }

        res.json({ mensagem: 'Produto excluído com sucesso.' });
    } catch (erro) {
        console.error('Erro ao excluir produto:', erro.message);
        res.status(500).json({ mensagem: 'Erro ao excluir produto.' });
    }
});

app.listen(porta, () => {
    console.log(`Servidor ativo na porta ${porta}`);
});
