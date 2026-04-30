require('dotenv').config(); // muat variabel dari .env PERTAMA KALI
const app  = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(` Server berjalan di http://localhost:${PORT}`);
});
