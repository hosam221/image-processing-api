# Image Processing API

This is a scalable API built with Node.js, Express, and TypeScript that resizes images on the fly. It includes caching to improve performance and uses the Sharp library for image processing.

## Features

- **Image Resizing:** Resize images by passing width and height parameters.
- **Caching:** Processed images are saved to disk; subsequent requests serve the cached file instantly.
- **Input Validation:** Ensures strict checking of filenames and dimensions.
- **TypeScript:** Fully typed codebase for reliability.
- **Testing:** Comprehensive Unit and Endpoint tests using Jasmine and SuperTest.

## Getting Started

### Prerequisites
- Node.js installed on your machine.
- NPM (Node Package Manager).

### Installation

1. Clone the repository:
   ```bash
   git clone [https://github.com/YOUR_USERNAME/image-processing-api.git](https://github.com/YOUR_USERNAME/image-processing-api.git)