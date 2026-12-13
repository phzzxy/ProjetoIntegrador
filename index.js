import express from 'express';
import cors from 'cors';
import conexo from './BN.js';

const app = express();
const porta = 8080;

app.use(cors());
app.use(express.json());
app.use(express.static('PI'));

app.get('/api/reservas', async (req, res) => {
    try {
        const [reservas] = await conexo.query(
            'SELECT * FROM reservas ORDER BY id DESC'
        );
        res.json(reservas);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao buscar reservas.' });
    }
});

app.post('/api/reservas', async (req, res) => {
    try {
        const { nome, data_reserva, horario, pessoas, observacoes } = req.body;

        if (!nome || !data_reserva || !horario || !pessoas) {
            return res.status(400).json({
                mensagem: 'Preencha todos os campos obrigatórios da reserva!'
            });
        }

        const sql = `
            INSERT INTO reservas (nome, data_reserva, horario, pessoas, observacoes)
            VALUES (?, ?, ?, ?, ?)
        `;

        const [resultado] = await conexo.execute(sql, [
            nome.trim(),
            data_reserva,
            horario,
            pessoas,
            observacoes ? observacoes.trim() : ''
        ]);

        res.status(201).json({
            mensagem: 'Reserva realizada com sucesso!',
            id: resultado.insertId
        });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao salvar reserva.' });
    }
});

app.get('/api/feedback', async (req, res) => {
    try {
        const [feedbacks] = await conexo.query(
            'SELECT id, nome, feedback, criado_em FROM feedbacks ORDER BY id DESC'
        );
        res.json(feedbacks);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao buscar feedbacks.' });
    }
});

app.post('/api/feedback', async (req, res) => {
    try {
        const { nome, email, feedback } = req.body;

        if (!nome || !email || !feedback) {
            return res.status(400).json({
                mensagem: 'Preencha nome, e-mail e avaliação!'
            });
        }

        const sql = `
            INSERT INTO feedbacks (nome, email, feedback)
            VALUES (?, ?, ?)
        `;

        const [resultado] = await conexo.execute(sql, [
            nome.trim(),
            email.trim(),
            feedback.trim()
        ]);

        res.status(201).json({
            mensagem: 'Feedback enviado com sucesso!',
            id: resultado.insertId
        });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao salvar feedback.' });
    }
});

app.get('/produtos', async (req, res) => {
    try {
        const [produtos] = await conexo.query(
            'SELECT * FROM produtos ORDER BY id DESC'
        );
        res.json(produtos);
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao buscar produtos' });
    }
});

app.post('/produtos', async (req, res) => {
    try {
        const { nome, descricao, preco, categoria } = req.body;

        if (!nome || !descricao || !categoria || preco === undefined || Number(preco) < 0 || !Number.isFinite(Number(preco))) {
            return res.status(400).json({ mensagem: 'Preencha os dados corretamente!' });
        }

        const [resultado] = await conexo.execute(
            'INSERT INTO produtos (nome, descricao, preco, categoria) VALUES (?, ?, ?, ?)',
            [nome, descricao, Number(preco), categoria]
        );

        res.status(201).json({
            mensagem: 'Produto cadastrado com sucesso!',
            id: resultado.insertId
        });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao cadastrar produto' });
    }
});

app.delete('/produtos/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({ mensagem: 'ID inválido!' });
        }

        const [resultado] = await conexo.execute(
            'DELETE FROM produtos WHERE id = ?',
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensagem: 'Produto não encontrado!' });
        }

        res.json({ mensagem: 'Produto excluído com sucesso!' });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao excluir produto' });
    }
});

app.delete('/api/reservas/:id', async (req, res) => {
    try {
        const { id } = req.params;
        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({ mensagem: 'ID inválido!' });
        }

        const [resultado] = await conexo.execute(
            'DELETE FROM reservas WHERE id = ?',
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensagem: 'Reserva não encontrada!' });
        }

        res.json({ mensagem: 'Reserva excluída com sucesso!' });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao excluir reserva.' });
    }
});

app.delete('/api/feedback/:id', async (req, res) => {
    try {
        const { id } = req.params;
        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({ mensagem: 'ID inválido!' });
        }

        const [resultado] = await conexo.execute(
            'DELETE FROM feedbacks WHERE id = ?',
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensagem: 'Feedback não encontrado!' });
        }

        res.json({ mensagem: 'Feedback excluído com sucesso!' });
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao excluir feedback.' });
    }
});



app.listen(porta, () => {
    console.log(`Servidor ativo em http://localhost:${porta}`);
});