const express = require('express');
const cors = require('cors');
const app = express();
const orderRoutes = require('./routes/order');

app.use(cors());     
app.use(express.json());
app.use('/orders', orderRoutes);

app.listen(3003, () => console.log('Order service running on port 3003'));
