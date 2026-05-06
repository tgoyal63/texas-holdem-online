const VALID_TYPES = ['deposit', 'withdrawal', 'bet', 'win', 'refund'];

const ledger = [
  { id: 1, type: 'deposit',    amount: 100000, playerId: 'player1@demo.com', createdAt: '2026-05-01T09:00:00.000Z' },
  { id: 2, type: 'bet',        amount:   5000, playerId: 'player1@demo.com', createdAt: '2026-05-01T09:15:00.000Z' },
  { id: 3, type: 'win',        amount:  12000, playerId: 'player1@demo.com', createdAt: '2026-05-01T09:30:00.000Z' },
  { id: 4, type: 'deposit',    amount: 100000, playerId: 'player2@demo.com', createdAt: '2026-05-02T14:00:00.000Z' },
  { id: 5, type: 'bet',        amount:   8000, playerId: 'player2@demo.com', createdAt: '2026-05-02T14:20:00.000Z' },
  { id: 6, type: 'refund',     amount:   8000, playerId: 'player2@demo.com', createdAt: '2026-05-02T14:21:00.000Z' },
  { id: 7, type: 'withdrawal', amount:  50000, playerId: 'player1@demo.com', createdAt: '2026-05-03T08:00:00.000Z' },
  { id: 8, type: 'bet',        amount:   2500, playerId: 'player2@demo.com', createdAt: '2026-05-03T10:05:00.000Z' },
  { id: 9, type: 'win',        amount:   5000, playerId: 'player2@demo.com', createdAt: '2026-05-03T10:06:00.000Z' },
  { id: 10, type: 'withdrawal', amount: 20000, playerId: 'player2@demo.com', createdAt: '2026-05-03T16:30:00.000Z' },
];

module.exports = { ledger, VALID_TYPES };
