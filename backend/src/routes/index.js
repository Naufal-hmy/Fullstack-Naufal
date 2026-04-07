const express = require('express');
const router = express.Router();

const homeRouter = require('./homeRoutes');
const userRouter = require('./userRoutes');

router.use('/', homeRouter);
router.use('/users', userRouter);

module.exports = router;
