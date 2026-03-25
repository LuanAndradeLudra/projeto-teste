import 'dotenv/config';

export const env = {
  port: process.env.PORT ?? '3000',
  targetUrl: process.env.TARGET_URL ?? 'http://omnissolucoes.com/teste3/',
  downloadsDir: process.env.DOWNLOADS_DIR ?? 'downloads',
  outputPath: process.env.OUTPUT_PATH ?? 'output/unified.zip',
};
