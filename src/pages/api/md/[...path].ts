/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type {NextApiRequest, NextApiResponse} from 'next';
import fs from 'fs';
import path from 'path';

const FOOTER = `
---

## Sitemap

[Overview of all docs pages](/llms.txt)
`;

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const pathSegments = req.query.path;
  if (!pathSegments) {
    return res.status(404).send('Not found');
  }

  const filePath = Array.isArray(pathSegments)
    ? pathSegments.join('/')
    : pathSegments;

  // Reject path traversal segments and /index.md URLs (use /foo.md instead)
  const segments = filePath.split(/[/\\]/);
  const nonEmptySegments = segments.filter((segment) => segment !== '');
  if (
    nonEmptySegments.length === 0 ||
    segments.some((segment) => segment === '.' || segment === '..') ||
    nonEmptySegments[nonEmptySegments.length - 1] === 'index'
  ) {
    return res.status(404).send('Not found');
  }

  const contentDir = path.resolve(process.cwd(), 'src/content');

  // Try exact path first, then with /index
  const candidates = [
    path.resolve(contentDir, filePath + '.md'),
    path.resolve(contentDir, filePath, 'index.md'),
  ];

  for (const fullPath of candidates) {
    if (!fullPath.startsWith(contentDir + path.sep)) {
      continue;
    }
    try {
      const content = fs.readFileSync(fullPath, 'utf8');
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.status(200).send(content + FOOTER);
    } catch {
      // Try next candidate
    }
  }

  res.status(404).send('Not found');
}
