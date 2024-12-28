// Import necessary modules
const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const multer = require('multer');
const upload = multer();

// Middleware
app.use(bodyParser.json());
app.use(express.static('public'));cus

// Endpoint to handle GPS and Camera data
app.post('/capture-data', upload.none(), (req, res) => {
  const { gpsData, imageData, fallbackData } = req.body;

  if (gpsData && imageData) {
    console.log('GPS Data:', gpsData);
    console.log('Image Captured:', imageData);
    // Save or process the data (e.g., save to DB, visualize on the dashboard)
    res.status(200).send('GPS and Camera data received successfully.');
  } else if (fallbackData) {
    console.log('Fallback Data:', fallbackData);
    res.status(200).send('Fallback data received successfully.');
  } else {
    res.status(400).send('No valid data received.');
  }
});

// HTML file served for user interaction
app.get('/track', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Start the server
app.listen(3000, () => {
  console.log('Server running on port 3000');
});
