const express = require('express');
const app = express();
const postRoutes = require('./routes/postRoutes');

app.use(express.json());

app.get('/api/vi/posts',postRoutes);

const PORT = 3000;

app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`);
});