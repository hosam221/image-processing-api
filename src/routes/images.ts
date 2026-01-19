import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import resizeImage from '../utilities/resizer';

const images = express.Router();

images.get('/', async (req: Request, res: Response): Promise<void> => {
  const filename = req.query.filename as string;
  const width = req.query.width ? parseInt(req.query.width as string) : null;
  const height = req.query.height ? parseInt(req.query.height as string) : null;

  if (!filename || !width || !height || isNaN(width) || isNaN(height)) {
    res
      .status(400)
      .send('Error: Please provide a valid filename, width, and height.');
    return;
  }

  const thumbPath = path.resolve(
    __dirname,
    `../../images/thumb/${filename}_${width}_${height}.jpg`
  );
  const fullPath = path.resolve(__dirname, `../../images/full/${filename}.jpg`);

  if (!fs.existsSync(fullPath)) {
    res.status(404).send('Error: Image not found in full folder.');
    return;
  }

  if (fs.existsSync(thumbPath)) {
    res.sendFile(thumbPath);
    return;
  }

  try {
    const newImagePath = await resizeImage({ filename, width, height });
    res.sendFile(newImagePath);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error processing image.');
  }
});

export default images;
