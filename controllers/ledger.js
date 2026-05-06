const { ledger, VALID_TYPES } = require('../utils/mockLedgerData');
const { asyncHandler, ValidationError } = require('../utils/errors');
const { sendSuccess } = require('../utils/response');
const { HTTP_STATUS } = require('../utils/constants');

/**
 * @route   GET /api/v1/ledger
 * @desc    Return all ledger rows, optionally filtered by type
 * @access  Public
 * @query   type - one of: deposit | withdrawal | bet | win | refund
 */
exports.getLedger = asyncHandler(async (req, res) => {
  const { type } = req.query;

  if (type !== undefined) {
    if (!VALID_TYPES.includes(type)) {
      throw new ValidationError('Invalid query parameter', [
        {
          param: 'type',
          msg: `"type" must be one of: ${VALID_TYPES.join(', ')}`,
          value: type,
        },
      ]);
    }
  }

  const rows = type ? ledger.filter((row) => row.type === type) : ledger;

  return sendSuccess(res, rows, 'Ledger retrieved successfully', HTTP_STATUS.OK);
});
