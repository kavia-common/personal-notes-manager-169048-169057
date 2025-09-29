'use strict';

/**
 * PUBLIC_INTERFACE
 * validate - Express middleware factory to validate req parts with Joi schemas
 * This is a public function.
 */
function validate({ body, params, query }) {
  /** This is a public function. Validates request using provided Joi schemas. */
  return (req, res, next) => {
    try {
      if (params) {
        const { error, value } = params.validate(req.params);
        if (error) return res.status(400).json({ status: 'error', message: error.message });
        req.params = value;
      }
      if (query) {
        const { error, value } = query.validate(req.query);
        if (error) return res.status(400).json({ status: 'error', message: error.message });
        req.query = value;
      }
      if (body) {
        const { error, value } = body.validate(req.body);
        if (error) return res.status(400).json({ status: 'error', message: error.message });
        req.body = value;
      }
      return next();
    } catch (err) {
      return next(err);
    }
  };
}

module.exports = {
  validate,
};
