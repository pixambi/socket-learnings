const express = require('express');
const _ = require('lodash');
const axios = require('axios');

const app = express();

app.get('/', (req, res) => {
  res.json({ message: _.capitalize('hello from the lab') });
});

app.get('/ip', async (req, res) => {
  const { data } = await axios.get('https://api.ipify.org?format=json');
  res.json(data);
});

if (require.main === module) {
  app.listen(3000, () => console.log('Listening on :3000'));
}

module.exports = app;
