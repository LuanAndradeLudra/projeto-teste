import { Request, Response } from 'express';
import { CrawlingManager } from '../../infrastructure/managers/CrawlingManager';
import { Logger } from '../../shared/logger/Logger';

export class CrawlingController {
  private readonly manager = CrawlingManager.getInstance();
  private readonly logger = Logger.getInstance();

  download = async (_req: Request, res: Response): Promise<void> => {
    try {
      const outputPath = await this.manager.run();
      res.download(outputPath, 'unified.zip');
    } catch (error) {
      this.logger.error('Pipeline failed', error);
      res.status(500).json({ error: 'Failed to process files. Check logs for details.' });
    }
  };
}
