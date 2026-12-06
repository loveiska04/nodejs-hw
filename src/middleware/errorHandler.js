
import createHttpError from 'http-errors';

const { HttpError } = createHttpError;

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof HttpError) {
    return res.status(err.status).json({
      message: err.message,
    });
  }

  res.status(500).json({
    message: 'Internal Server Error',
  });
};
