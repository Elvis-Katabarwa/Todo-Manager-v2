import { z } from "zod";

const validateRequest = (schema) => {
  return (req, res, next) => {
    const body = req.body;

    const result = schema.safeParse(body);

    if (!result.success) {
      console.error(z.prettifyError(result.error));
      const flat = z.flattenError(result.error);
      return res.status(401).json({ error: flat.fieldErrors });
    }

    req.body = result.data;
    next();
  };
};

export default validateRequest;
