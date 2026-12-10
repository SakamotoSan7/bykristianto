import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Streams MP4 files from `assets/videos-ready-upload/`, `assets/videos-web/`,
 * and `assets/videos/` during `vite dev` and `vite preview` with full HTTP
 * Byte-Range (`206 Partial Content`) support, without duplicating raw MP4s into `dist/`.
 */
function localVideoStreamerPlugin(): Plugin {
	const videoDirs = [
		path.resolve(process.cwd(), 'assets', 'videos-ready-upload'),
		path.resolve(process.cwd(), 'assets', 'videos-web'),
		path.resolve(process.cwd(), 'assets', 'videos'),
	];
	const routePrefix = '/local-videos/';

	const resolveSafeVideoPath = (requestedFile: string): string | null => {
		for (const dir of videoDirs) {
			const resolvedDir = path.resolve(dir);
			const candidate = path.join(resolvedDir, requestedFile);
			if (path.resolve(candidate).startsWith(resolvedDir + path.sep) && fs.existsSync(candidate)) {
				return candidate;
			}
		}
		return null;
	};

	const handleVideoRequest = (
		req: IncomingMessage,
		res: ServerResponse,
		next: () => void
	) => {
		const rawUrl = req.url?.split('?')[0] ?? '';
		if (!rawUrl.startsWith(routePrefix)) {
			next();
			return;
		}

		const requestedFile = path.basename(decodeURIComponent(rawUrl.slice(routePrefix.length)));
		if (!requestedFile || !requestedFile.toLowerCase().endsWith('.mp4')) {
			res.statusCode = 404;
			res.end('Video not found');
			return;
		}

		const fullPath = resolveSafeVideoPath(requestedFile);
		if (!fullPath) {
			res.statusCode = 404;
			res.end('Video not found');
			return;
		}

		const stat = fs.statSync(fullPath);
		const fileSize = stat.size;
		const rangeHeader = req.headers.range;

		if (rangeHeader) {
			const match = /bytes=(\d+)-(\d*)/.exec(rangeHeader);
			if (!match) {
				res.statusCode = 416;
				res.setHeader('Content-Range', `bytes */${fileSize}`);
				res.end();
				return;
			}
			const start = Number(match[1]);
			const requestedEnd = match[2] ? Number(match[2]) : fileSize - 1;
			const end = Math.min(requestedEnd, fileSize - 1);

			if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= fileSize) {
				res.statusCode = 416;
				res.setHeader('Content-Range', `bytes */${fileSize}`);
				res.end();
				return;
			}

			const chunkSize = end - start + 1;
			res.statusCode = 206;
			res.setHeader('Content-Range', `bytes ${start}-${end}/${fileSize}`);
			res.setHeader('Accept-Ranges', 'bytes');
			res.setHeader('Content-Length', String(chunkSize));
			res.setHeader('Content-Type', 'video/mp4');
			res.setHeader('Cache-Control', 'no-cache');

			if (req.method === 'HEAD') {
				res.end();
				return;
			}
			fs.createReadStream(fullPath, { start, end }).pipe(res);
			return;
		}

		res.statusCode = 200;
		res.setHeader('Accept-Ranges', 'bytes');
		res.setHeader('Content-Length', String(fileSize));
		res.setHeader('Content-Type', 'video/mp4');
		res.setHeader('Cache-Control', 'no-cache');

		if (req.method === 'HEAD') {
			res.end();
			return;
		}
		fs.createReadStream(fullPath).pipe(res);
	};

	return {
		name: 'local-video-streamer',
		configureServer(server) {
			server.middlewares.use(handleVideoRequest);
		},
		configurePreviewServer(server) {
			server.middlewares.use(handleVideoRequest);
		},
	};
}

/**
 * Rewrites `/id` and `/id/` cleanly during `vite dev` and `vite preview`
 * so bilingual canonical URLs resolve directly without changing the browser path.
 */
function localizedRoutePlugin(): Plugin {
	return {
		name: 'localized-id-route',
		configureServer(server) {
			server.middlewares.use((req, _res, next) => {
				const rawUrl = req.url ?? '';
				const [pathname, query] = rawUrl.split('?');
				if (pathname === '/id' || pathname === '/id/') {
					req.url = '/' + (query ? `?${query}` : '');
				}
				next();
			});
		},
		configurePreviewServer(server) {
			server.middlewares.use((req, _res, next) => {
				const rawUrl = req.url ?? '';
				const [pathname, query] = rawUrl.split('?');
				if (pathname === '/id' || pathname === '/id/') {
					req.url = '/id/index.html' + (query ? `?${query}` : '');
				}
				next();
			});
		},
	};
}

/**
 * Dev-only localhost API (`vite dev` ONLY — never mounted in preview or production)
 * allowing Kristianto to manage `src/data/videos-catalog.json` via LocalCatalogAdmin.
 */
function localCatalogAdminPlugin(): Plugin {
	const catalogPath = path.resolve(process.cwd(), 'src', 'data', 'videos-catalog.json');
	const apiPrefix = '/__studio-api/';

	const isLoopbackRequest = (req: IncomingMessage): boolean => {
		const host = (req.headers.host ?? '').toLowerCase();
		const origin = (req.headers.origin ?? '').toLowerCase();
		const isLocalHost =
			host.startsWith('localhost:') ||
			host.startsWith('127.0.0.1:') ||
			host === 'localhost' ||
			host === '127.0.0.1';
		if (!isLocalHost) return false;
		if (!origin) return true;
		return (
			origin.startsWith('http://localhost:') ||
			origin.startsWith('http://127.0.0.1:') ||
			origin === 'http://localhost' ||
			origin === 'http://127.0.0.1'
		);
	};

	const listFiles = (dir: string, exts: string[]): string[] => {
		if (!fs.existsSync(dir)) return [];
		return fs
			.readdirSync(dir, { withFileTypes: true })
			.filter((d) => d.isFile() && exts.some((ext) => d.name.toLowerCase().endsWith(ext)))
			.map((d) => d.name)
			.sort();
	};

	return {
		name: 'local-catalog-admin-api',
		configureServer(server) {
			server.middlewares.use((req, res, next) => {
				const rawUrl = req.url?.split('?')[0] ?? '';
				if (!rawUrl.startsWith(apiPrefix)) {
					next();
					return;
				}

				if (!isLoopbackRequest(req)) {
					res.statusCode = 403;
					res.end(JSON.stringify({ error: 'Localhost requests only' }));
					return;
				}

				res.setHeader('Content-Type', 'application/json; charset=utf-8');

				if (rawUrl === '/__studio-api/catalog' && req.method === 'GET') {
					try {
						const raw = fs.readFileSync(catalogPath, 'utf8');
						res.statusCode = 200;
						res.end(raw);
					} catch (err) {
						res.statusCode = 500;
						res.end(JSON.stringify({ error: String(err) }));
					}
					return;
				}

				if (rawUrl === '/__studio-api/local-assets' && req.method === 'GET') {
					const readyVideos = listFiles(
						path.resolve(process.cwd(), 'assets', 'videos-ready-upload'),
						['.mp4']
					);
					const webVideos = listFiles(
						path.resolve(process.cwd(), 'assets', 'videos-web'),
						['.mp4']
					);
					const thumbs = listFiles(
						path.resolve(process.cwd(), 'public', 'thumbnails'),
						['.webp', '.png', '.jpg']
					).map((f) => `/thumbnails/${f}`);
					res.statusCode = 200;
					res.end(
						JSON.stringify({
							videos: Array.from(new Set([...readyVideos, ...webVideos])).sort(),
							thumbnails: thumbs,
						})
					);
					return;
				}

				if (rawUrl === '/__studio-api/catalog' && req.method === 'POST') {
					const chunks: Buffer[] = [];
					let totalBytes = 0;
					const MAX_BYTES = 2 * 1024 * 1024;
					req.on('data', (chunk: Buffer) => {
						totalBytes += chunk.length;
						if (totalBytes <= MAX_BYTES) chunks.push(chunk);
					});
					req.on('end', () => {
						if (totalBytes > MAX_BYTES) {
							res.statusCode = 413;
							res.end(JSON.stringify({ error: 'Payload too large' }));
							return;
						}
						try {
							const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8')) as {
								categories?: unknown;
								videos?: unknown;
							};
							if (!Array.isArray(parsed.categories) || !Array.isArray(parsed.videos)) {
								res.statusCode = 400;
								res.end(JSON.stringify({ error: 'Invalid catalog payload' }));
								return;
							}
							const tmpPath = `${catalogPath}.tmp`;
							fs.writeFileSync(tmpPath, JSON.stringify(parsed, null, 2) + '\n', 'utf8');
							fs.renameSync(tmpPath, catalogPath);
							res.statusCode = 200;
							res.end(JSON.stringify({ ok: true, count: parsed.videos.length }));
						} catch (err) {
							res.statusCode = 400;
							res.end(JSON.stringify({ error: String(err) }));
						}
					});
					return;
				}

				res.statusCode = 404;
				res.end(JSON.stringify({ error: 'Unknown studio API route' }));
			});
		},
	};
}

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),
		tailwindcss(),
		localVideoStreamerPlugin(),
		localCatalogAdminPlugin(),
		localizedRoutePlugin(),
	],
	build: {
		rollupOptions: {
			output: {
				manualChunks(id) {
					if (id.includes('node_modules')) {
						if (id.includes('gsap')) return 'vendor-gsap';
						if (id.includes('react')) return 'vendor-react';
					}
				},
			},
		},
	},
});
