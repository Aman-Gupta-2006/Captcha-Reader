const fs = require('fs');
const sharp = require('sharp');
const axios = require('axios');
const tesseract = require('tesseract.js');

// Step 1: Download the CAPTCHA image
const imageUrl = 'data:image/jpg;base64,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'; // Replace with actual CAPTCHA image URL
const imagePath = 'captcha.jpg';
const preprocessedImagePath = 'captcha_preprocessed.jpg';

axios({
  method: 'get',
  url: imageUrl,
  responseType: 'stream'
}).then(response => {
  const writer = fs.createWriteStream(imagePath);
  response.data.pipe(writer);

  writer.on('finish', () => {
    console.log('Captcha image saved as', imagePath);

    // Step 2: Preprocess the image
    preprocessImage(imagePath, preprocessedImagePath);
  });

  writer.on('error', console.error);
}).catch(console.error);

// Step 2: Preprocess the image using Sharp
function preprocessImage(inputPath, outputPath) {
  sharp(inputPath)
    .grayscale() // Convert to grayscale
    .modulate({ brightness: 2, contrast: 2 }) // Enhance brightness and contrast
    .threshold(128) // Apply binary thresholding
    .toFile(outputPath, (err, info) => {
      if (err) {
        console.error('Error during preprocessing:', err);
      } else {
        console.log('Image preprocessed for OCR:', info);
        // Step 3: Recognize text from the preprocessed image
        recognizeCaptcha(outputPath);
      }
    });
}

// Step 3: Recognize CAPTCHA text using Tesseract.js
function recognizeCaptcha(imagePath) {
  tesseract.recognize(imagePath, 'eng', {
    tessedit_char_whitelist: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', // Only alphanumeric characters
    tessedit_pageseg_mode: 7 // Assume a single line of text
  }).then(({ data: { text } }) => {
    console.log('Recognized CAPTCHA text:', text.trim());
  }).catch(console.error);
}
