const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const app = express();
const port = 3001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: '*',
}));
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/api/status', (req, res) => {
  res.json({ status: 'ok', code: 200 });
});

app.post('/api/status', (req, res) => {
  res.json({ status: 'ok', code: 200 });
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
