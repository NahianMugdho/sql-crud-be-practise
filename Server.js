const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const testRoutes = require('./routes/testingRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Auth routes


// Protected murgi routes
app.use('/tests', testRoutes);

app.get('/', (req, res) => {
  res.json("From Backend Side");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
