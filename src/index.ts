import express from 'express';

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello from the Express server! Check your console.');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  console.log('hello bcw');
});