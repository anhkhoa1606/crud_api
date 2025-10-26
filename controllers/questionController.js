import fs from 'fs-extra';
const file = './data/questions.json';

export const getQuestions = (req, res) => {
  const questions = fs.readJsonSync(file, { throws: false }) || [];
  res.json(questions);
};

export const getQuestion = (req, res) => {
  const questions = fs.readJsonSync(file, { throws: false }) || [];
  const question = questions.find(q => q.id === parseInt(req.params.id));
  if (!question) return res.status(404).json({ message: 'Question not found' });
  res.json(question);
};

export const createQuestion = (req, res) => {
  const questions = fs.readJsonSync(file, { throws: false }) || [];
  const { question, answer } = req.body;
  if (!question || !answer) return res.status(400).json({ message: 'Invalid data' });
  const newQuestion = { id: Date.now(), question, answer };
  questions.push(newQuestion);
  fs.writeJsonSync(file, questions);
  res.status(201).json(newQuestion);
};

export const updateQuestion = (req, res) => {
  const questions = fs.readJsonSync(file, { throws: false }) || [];
  const index = questions.findIndex(q => q.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Question not found' });
  questions[index] = { ...questions[index], ...req.body };
  fs.writeJsonSync(file, questions);
  res.json(questions[index]);
};

export const deleteQuestion = (req, res) => {
  let questions = fs.readJsonSync(file, { throws: false }) || [];
  const index = questions.findIndex(q => q.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Question not found' });
  questions.splice(index, 1);
  fs.writeJsonSync(file, questions);
  res.json({ message: 'Deleted successfully' });
};
