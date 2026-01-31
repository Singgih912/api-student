const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const route = require('./router/route');
app.use('/siswa', route);

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Server berjalan pada port ${port}`);
  });
}

module.exports = app;
