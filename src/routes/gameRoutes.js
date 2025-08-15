// voltado ao jogo, cada jogo deve estar associado a um gamer

const gameController = require( '../controllers/gameController.js');
const express = require('express');

const router = express.Router();

// Pegar jogos de um gamer específico
router.get('/gamer/:gamerId', gameController.getGamesByGamerId);

// Pegar todos os jogos
router.get('/', gameController.getAllGames);

// pegar um jogo específico pelo ID
router.get('/:id', gameController.getGameById);

// Criar um novo jogo onde o dono será passado no corpo da requisição  (body)
router.post('/', gameController.createGame);

// Route to update a gamer by ID
router.put('/:id', gameController.updateGame);
// Route to delete a gamer by ID
router.delete('/:id', gameController.deleteGame);

module.exports = router;


