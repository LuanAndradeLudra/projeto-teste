import express from 'express';
import { env } from './config/env';
import routes from './presentation/routes';
import { Logger } from './shared/logger/Logger';

const app = express();
const logger = Logger.getInstance();

app.use('/api', routes);

app.listen(env.port, () => {
  logger.info(`Server running on http://localhost:${env.port}`);
});

export default app;
