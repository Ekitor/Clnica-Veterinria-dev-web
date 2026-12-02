const router = require('express').Router();

router.use('/tutores', require('./tutorRoutes'));
router.use('/animais', require('./animalRoutes'));

module.exports = router;
