# CAPTCHA Solver Demo

This project demonstrates how to download, preprocess, and solve a CAPTCHA image using Node.js. It leverages several powerful libraries for image processing and optical character recognition (OCR).

## Features
- Downloads a CAPTCHA image (base64-encoded in the demo)
- Preprocesses the image (grayscale, brightness/contrast enhancement, thresholding)
- Uses Tesseract.js to recognize and extract text from the CAPTCHA

## Technologies Used
- [Node.js](https://nodejs.org/)
- [axios](https://www.npmjs.com/package/axios) - For HTTP requests
- [sharp](https://www.npmjs.com/package/sharp) - For image processing
- [tesseract.js](https://www.npmjs.com/package/tesseract.js) - For OCR
- [fs](https://nodejs.org/api/fs.html) - For file system operations

## Getting Started

### Prerequisites
- Node.js installed on your system

### Installation
1. Clone or download this repository.
2. Install dependencies:
   ```bash
   npm install
   ```

### Usage
1. Run the script:
   ```bash
   node abc.js
   ```
2. The script will:
   - Download a CAPTCHA image (from a base64 string in this demo)
   - Preprocess the image and save it as `captcha_preprocessed.jpg`
   - Use OCR to extract and print the CAPTCHA text

## Customization
- To use a real CAPTCHA image URL, replace the `imageUrl` variable in `abc.js` with the actual URL.
- Adjust preprocessing steps in `preprocessImage()` as needed for your specific CAPTCHA type.

## License
This project is for demonstration and educational purposes only.
