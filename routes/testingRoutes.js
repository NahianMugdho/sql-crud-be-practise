const express = require('express');
const router = express.Router();
const testController = require('../Controllers/testingControllers');

router.get('/', testController.getAll);
router.post('/', testController.create);
router.delete('/:id', testController.delete);
router.put('/:id', testController.update);

module.exports = router;
