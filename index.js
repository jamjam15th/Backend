const express = require('express');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const passport = require('passport');
const cors = require('cors');

require('dotenv').config();
require('./config/passport');

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));

// Middlewares
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use(passport.initialize());

app.use('/api/auth', authRoutes);
app.use('/', (req, res) => {
    return res.json({ 'msg': "this is the home page."});
});

app.listen(process.env.PORT, async () => {
    console.log(`Server Started at port: ${process.env.PORT}`);
});