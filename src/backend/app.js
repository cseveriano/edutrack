// Arquivo de exemplo do backend - ponto de partida
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.json({status: 'ok'});
});

app.listen(port, () => {
  console.log(`EduTrack backend listening on port ${port}`);
});
