import express from 'express';
import bodyParser from 'body-parser';
import faqRoutes from './routes/faqRoutes.js';
import questionRoutes from './routes/questionRoutes.js';

const app = express();
app.use(bodyParser.json());

app.use('/api/faqs', faqRoutes);
app.use('/api/questions', questionRoutes);

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
