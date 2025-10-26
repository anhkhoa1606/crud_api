import fs from 'fs-extra';
const file = './data/faqs.json';

export const getFaqs = (req, res) => {
  const faqs = fs.readJsonSync(file, { throws: false }) || [];
  res.json(faqs);
};

export const getFaq = (req, res) => {
  const faqs = fs.readJsonSync(file, { throws: false }) || [];
  const faq = faqs.find(f => f.id === parseInt(req.params.id));
  if (!faq) return res.status(404).json({ message: 'FAQ not found' });
  res.json(faq);
};

export const createFaq = (req, res) => {
  const faqs = fs.readJsonSync(file, { throws: false }) || [];
  const { question, answer } = req.body;
  if (!question || !answer) return res.status(400).json({ message: 'Invalid data' });
  const newFaq = { id: Date.now(), question, answer };
  faqs.push(newFaq);
  fs.writeJsonSync(file, faqs);
  res.status(201).json(newFaq);
};

export const updateFaq = (req, res) => {
  const faqs = fs.readJsonSync(file, { throws: false }) || [];
  const index = faqs.findIndex(f => f.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'FAQ not found' });
  faqs[index] = { ...faqs[index], ...req.body };
  fs.writeJsonSync(file, faqs);
  res.json(faqs[index]);
};

export const deleteFaq = (req, res) => {
  let faqs = fs.readJsonSync(file, { throws: false }) || [];
  const index = faqs.findIndex(f => f.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'FAQ not found' });
  faqs.splice(index, 1);
  fs.writeJsonSync(file, faqs);
  res.json({ message: 'Deleted successfully' });
};
