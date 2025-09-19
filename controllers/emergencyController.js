const asyncHandler = require('express-async-handler');
const Emergency = require('../models/Emergency');

exports.getHelplines = asyncHandler(async (req, res) => {
  const country = req.query.country || 'India';
  const data = await Emergency.findOne({ country });
  if (!data) {
    return res.json({
      country,
      helplines: [{ name: 'KIRAN', number: '9152987821', notes: 'India mental health helpline' }]
    });
  }
  res.json(data);
});
