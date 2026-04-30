const logger = (req, res, next) => {
  const waktu = new Date().toLocaleString('id-ID'); // format waktu Indonesia
  console.log(`[${waktu}] ${req.method} ${req.url}`);
  next();
};

module.exports = logger;
