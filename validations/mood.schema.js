const { z } = require('zod');

const addMoodSchema = z.object({
  mood: z.string(),
  score: z.number().min(0).max(10).optional(),
  note: z.string().max(1000).optional()
});

module.exports = { addMoodSchema };
