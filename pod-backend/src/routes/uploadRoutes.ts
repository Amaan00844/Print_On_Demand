import path from 'path';
import express, { Request, Response } from 'express';
import multer from 'multer';

const router = express.Router();

const storage = multer.diskStorage({
  destination(req: Request, file: any, cb: (error: Error | null, destination: string) => void) {
    cb(null, 'uploads/');
  },
  filename(req: Request, file: any, cb: (error: Error | null, filename: string) => void) {
    cb(
      null,
      `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

function checkFileType(file: any, cb: any) {
  const filetypes = /jpg|jpeg|png/;
  const extname = filetypes.test(
    path.extname(file.originalname).toLowerCase()
  );
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Images only!'));
  }
}

const upload = multer({
  storage,
  fileFilter: function (req: any, file: any, cb: any) {
    checkFileType(file, cb);
  },
});

router.post('/', upload.single('image'), (req: Request, res: Response) => {
  const request = req as any;
  if (request.file) {
    res.send({
      message: 'Image uploaded',
      image: `/${request.file.path.replace('\\', '/')}`,
    });
  } else {
    res.status(400).send({ message: 'No file uploaded' });
  }
});

export default router;
