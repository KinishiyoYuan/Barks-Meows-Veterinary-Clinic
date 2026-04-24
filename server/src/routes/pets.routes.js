const express = require('express');
const router = express.Router();
const { addPet, getMyPets, deletePet } = require('../controllers/pets.controller');
const { protect } = require('../middleware/auth.middleware');

router.post('/', protect, addPet);
router.get('/', protect, getMyPets);
router.delete('/:id', protect, deletePet);

module.exports = router;