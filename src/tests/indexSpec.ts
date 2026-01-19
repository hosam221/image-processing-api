import supertest from 'supertest';
import app from '../index'; // Import the app we just exported
import resizeImage from '../utilities/resizer'; // Import the utility directly
import path from 'path';
import fs from 'fs';

// Initialize SuperTest with our app
const request = supertest(app);

describe('Image Processing API Tests', () => {
  // --- TEST 1: Endpoint Test (Integration) ---
  describe('GET /api/images', () => {
    it('responds with 200 status for valid filename and size', async () => {
      // Make a fake request to our server
      const response = await request.get(
        '/api/images?filename=encenadaport&width=200&height=200'
      );

      // Expect the status code to be 200 (OK)
      expect(response.status).toBe(200);
    });

    it('responds with 400 status for missing parameters', async () => {
      const response = await request.get('/api/images?filename=encenadaport'); // Missing width/height
      expect(response.status).toBe(400);
    });
  });

  // --- TEST 2: Image Processing Function (Unit) ---
  describe('Image Resizing Function', () => {
    it('successfully creates a resized image file', async () => {
      // 1. Define the test file path
      const testFile = 'encenadaport';
      const width = 100;
      const height = 100;
      const expectedPath = path.resolve(
        __dirname,
        `../../images/thumb/${testFile}_${width}_${height}.jpg`
      );

      // 2. Clean up: Delete the file if it exists from a previous run
      if (fs.existsSync(expectedPath)) {
        fs.unlinkSync(expectedPath);
      }

      // 3. Run the function
      await resizeImage({ filename: testFile, width, height });

      // 4. Check: Does the file exist now?
      const fileExists = fs.existsSync(expectedPath);
      expect(fileExists).toBeTrue();
    });
  });
});
