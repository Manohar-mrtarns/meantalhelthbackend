// wrapper to use zod for request validation
module.exports = (schema, options = { type: 'body' }) => {
  return (req, res, next) => {
    try {
      const data = options.type === 'body' ? req.body :
                   options.type === 'query' ? req.query :
                   options.type === 'params' ? req.params : req.body;
      const result = schema.parse(data);
      // optionally replace req.body with parsed values
      if (options.type === 'body') req.body = result;
      if (options.type === 'query') req.query = result;
      if (options.type === 'params') req.params = result;
      next();
    } catch (err) {
      return res.status(400).json({ message: err.errors ? err.errors : err.message });
    }
  };
};
