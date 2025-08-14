const gamerController = require( '../controllers/gamerController.js');
const express = require('express');

const router = express.Router();

// Route to get all gamers
router.get('/', gamerController.getAllGamers);
// Route to create a new gamer
router.post('/', gamerController.createGamer);
// Route to get a gamer by ID
router.get('/:id', gamerController.getGamerById);
// Route to update a gamer by ID
router.put('/:id', gamerController.updateGamer);
// Route to delete a gamer by ID
router.delete('/:id', gamerController.deleteGamer);

module.exports = router;


