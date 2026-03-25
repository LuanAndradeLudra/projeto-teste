import { Router } from 'express';
import { CrawlingController } from '../controllers/CrawlingController';

const router = Router();
const controller = new CrawlingController();

router.get('/download', controller.download);

export default router;
