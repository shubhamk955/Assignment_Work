const express = require('express');
const bodyParser = require('body-parser');
const userRoutes = require('./routes/routes');

const app = express();
app.use(bodyParser.json());

app.use('/users', userRoutes);

const PORT = 8001;
app.listen(PORT, () => console.log(`server running on port ${PORT}`));
