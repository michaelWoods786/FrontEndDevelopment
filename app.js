const expresss = require('express'):
const fetch = require ('node-fetch');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(_dirname, 'public')));

app.get('/api/weather', async(req, res) => {
	

	if (!city) return res.status(400).json({




})
