const { z } = require('zod');

const postSchema = z.object({
  content: z.string().min(3).max(2000),
  pseudoName: z.string().max(50).optional()
});

module.exports = { postSchema };
