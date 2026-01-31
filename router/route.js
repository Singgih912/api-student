const express = require('express');
const router = express.Router();
const siswaController = require('../controller/siswaController');

router.get('/', siswaController.getAll);
router.post('/', siswaController.create);
router.put('/:id', siswaController.update);
router.delete('/:id', siswaController.remove);

module.exports = router;