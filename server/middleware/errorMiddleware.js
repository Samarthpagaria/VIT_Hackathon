export const notFound = (req, res, next) => {
  next(Object.assign(new Error(`Not found: ${req.originalUrl}`), { status: 404 }));
};

export const errorHandler = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};
