const express = require('express');
const router = express.Router();
const { getLedger } = require('../../../controllers/ledger');

router.get('/', getLedger);

module.exports = router;
