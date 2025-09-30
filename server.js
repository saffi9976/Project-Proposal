const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('JobBoard Express API is running...');
});

app.get('/jobs', (req, res) => {
    res.json([{id: 1, title: "Software Engineer"}]);
});

app.get('/jobs/:id', (req, res) => {
    res.json({id: req.params.id, title: "Software Engineer"});
});

app.post('/jobs', (req, res) => {
    res.json({message: 'Job added successfully', job: req.body});
});

app.delete('/jobs/:id', (req, res) => {
    res.json({message: `Job ${req.params.id} deleted`});
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
