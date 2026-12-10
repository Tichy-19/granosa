import express from 'express';

const app = express();
const PORT = Process.env. PORT || 3000;
const PORT = Process.env. PORT ||3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.render('home', { currentPage: 'home' });
});

app.get('/about', (req, res) => {
  res.render('about', { currentPage: 'about' });
});

app.get('/insights', (req, res) => {
  res.render('insights', { currentPage: 'insights' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { currentPage: 'contact' });
});

app.listen(PORT, () => {
  console.log(`GRANOSA is running at http://localhost:${PORT}`);
});