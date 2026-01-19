import express from 'express';
import images from './routes/images';

const app = express();
const port = 3000;

app.use('/api/images', images);

app.get('/', (req, res) => {
  res.send('Welcome to the Image Processing API!');
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server started at http://localhost:${port}`);
  });
}

export default app;