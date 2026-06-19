function logger(req, res, next) {
  const start = Date.now();
  const timestamp = new Date().toISOString();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const status = res.statusCode;
    const color = status >= 500 ? '\x1b[31m'
      : status >= 400 ? '\x1b[33m'
      : status >= 200 ? '\x1b[32m'
      : '\x1b[36m';
    const reset = '\x1b[0m';

    console.log(
      `${color}[${timestamp}] ${req.method} ${req.originalUrl} ${status} — ${duration}ms${reset}`
    );
  });

  next();
}

module.exports = logger;
