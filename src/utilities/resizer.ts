import sharp from 'sharp';
import path from 'path';

interface ResizeParams {
  filename: string;
  width: number;
  height: number;
}

const resizeImage = async ({
  filename,
  width,
  height,
}: ResizeParams): Promise<string> => {
  try {
    const inputPath = path.resolve(
      __dirname,
      `../../images/full/${filename}.jpg`
    );
    const outputPath = path.resolve(
      __dirname,
      `../../images/thumb/${filename}_${width}_${height}.jpg`
    );

    await sharp(inputPath).resize(width, height).toFile(outputPath);

    return outputPath;
  } catch (error) {
    console.error('Error processing image:', error);
    throw new Error('Could not resize image. Check if file exists.');
  }
};

export default resizeImage;
