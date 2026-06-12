import fs from 'node:fs/promises';
import path from 'node:path';
import type { Plugin } from 'vite';

const DATA_DIR = path.resolve('data');
const DATA_FILE = path.join(DATA_DIR, 'flashcards.json');
const EMPTY = JSON.stringify({ sections: [] }, null, 2);

async function readData(): Promise<string> {
  try {
    return await fs.readFile(DATA_FILE, 'utf-8');
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, EMPTY, 'utf-8');
    return EMPTY;
  }
}

async function writeData(body: string): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, body, 'utf-8');
}

function storageMiddleware(
  req: import('http').IncomingMessage,
  res: import('http').ServerResponse,
  next: () => void
) {
  const url = req.url?.split('?')[0];

  if (url !== '/api/flashcards') {
    next();
    return;
  }

  if (req.method === 'GET') {
    readData()
      .then((data) => {
        res.setHeader('Content-Type', 'application/json');
        res.statusCode = 200;
        res.end(data);
      })
      .catch(() => {
        res.statusCode = 500;
        res.end('Failed to read data');
      });
    return;
  }

  if (req.method === 'PUT') {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      const body = Buffer.concat(chunks).toString('utf-8');
      writeData(body)
        .then(() => {
          res.statusCode = 200;
          res.end('ok');
        })
        .catch(() => {
          res.statusCode = 500;
          res.end('Failed to save data');
        });
    });
    return;
  }

  res.statusCode = 405;
  res.end('Method not allowed');
}

export function flashcardsStorage(): Plugin {
  return {
    name: 'flashcards-storage',
    configureServer(server) {
      server.middlewares.use(storageMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(storageMiddleware);
    },
  };
}
