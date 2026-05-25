/* eslint-env node */

// ----- Load environment variables -----
require('dotenv').config();

// ----- Initialize Express -----
const express = require('express');
const app = express();

console.log("MONGO URI:", process.env.MONGODB_URI);

// ----- Configuration -----
const port = process.env.PORT || 3000;

// ----- Routes -----
const routes = require('./routes.js');

// ----- MongoDB (Mongoose) -----
const mongoose = require('mongoose');

const mongoURI = process.env.MONGODB_URI;

if (!mongoURI) {
	console.error("❌ MONGODB_URI is missing in .env file");
	process.exit(1);
}

mongoose.connect(mongoURI)
	.then(() => console.log("✅ MongoDB connected successfully"))
	.catch(err => console.error("❌ MongoDB connection error:", err));

// ----- Middleware -----
const bodyParser = require('body-parser');

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// ----- View Engine -----
app.set('view engine', 'pug');
app.set('views', './views');

// ----- CORS -----
const cors = require('cors');
app.use(cors());

// ----- Favicon -----
const favicon = require('serve-favicon');
const path = require('path');

app.use(favicon(path.join(__dirname, 'www', 'favicon.ico')));

// ----- Static Files -----
app.use(express.static('www'));

// ----- Routes -----
app.use('/', routes);

// ----- 404 Handler -----
app.use(function (req, res) {
	res.status(404);

	if (req.accepts('html')) {
		res.render('404', { url: req.url });
		return;
	}

	if (req.accepts('json')) {
		res.send({ error: 'Not found' });
		return;
	}

	res.type('txt').send('Not found');
});

// ----- Start Server -----
app.listen(port, function (err) {
	if (err) throw err;
	console.log('🚀 App listening on port ' + port);
});