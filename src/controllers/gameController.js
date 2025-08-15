const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


module.exports = {
    async createGame(req, res) {
        const { title, system, id_gamers} = req.body;

        try {
            const newGame = await prisma.games.create({
                data: {
                    title,
                    system,
                    id_gamers,
                },
            });
            res.status(201).json(newGame);
        } catch (error) {
            res.status(500).json({ error: 'Failed to create game' });
        }
    },

    async getAllGames (req, res) {
        try {
            const games = await prisma.games.findMany();
            res.status(200).json(games);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve games' });
        }
    },

    // Pegar jogos de um gamer específico
    async getGamesByGamerId (req, res) {
        const { gamerId } = req.params;

        try {
            const games = await prisma.games.findMany({
                where: { id_gamers: parseInt(gamerId) },
            });
            res.status(200).json(games);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve games for the specified gamer' });
        }
    },

    async getGameById (req, res) {
        const { id } = req.params;

        try {
            const game = await prisma.games.findUnique({
                where: { id: parseInt(id) },
            });
            if (!game) {
                return res.status(404).json({ error: 'Game not found' });
            }
            res.status(200).json(game);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve game' });
        }
    },

    async updateGame (req, res) {
        const { id } = req.params;
        const { title, system, id_gamers } = req.body;

        try {
            const updatedGame = await prisma.games.update({
                where: { id: parseInt(id) },
                data: {
                    title,
                    system,
                    id_gamers,
                },
            });
            res.status(200).json(updatedGame);
        } catch (error) {
            res.status(500).json({ error: 'Failed to update game' });
        }
    },

    async deleteGame (req, res) {
        const { id } = req.params;

        try {
            await prisma.games.delete({
                where: { id: parseInt(id) },
            });
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete game' });
        }
    }


};
    

