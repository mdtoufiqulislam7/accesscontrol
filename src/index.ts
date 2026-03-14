import app from './app';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.S_PORT|| 5000;

app.listen(PORT, () => {
  console.log(`Server is breathing on http://localhost:${PORT}`);
});