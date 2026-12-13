import { z } from "zod";

const validateRequest = (schema) => {
  return (req, res, next) => {
    const body = req.body;
    console.log(body);

    const result = schema.safeParse(body);

    if (!result.success) {
      console.error(z.prettifyError(result.error));
      return res.status(400).json({
        message: "Validation failed",
        error: result.error.flatten().fieldErrors,
      });
    }

    req.body = result.data;
    next();
  };
};

export default validateRequest;
