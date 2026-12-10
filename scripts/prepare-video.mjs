#!/usr/bin/env node
/**
 * Converts a raw video file into a web-ready H.264 MP4 (`faststart`) in
 * `assets/videos-ready-upload/<slug>.mp4` and extracts a clean `.webp`
 * thumbnail into `public/thumbnails/<slug>.webp`.
 *
 * Usage:
 *   node scripts/prepare-video.mjs <input.mp4> <clean-slug> [thumbSecond] [--start=0] [--end=180] [--crf=24]
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith('--'));
const flags = Object.fromEntries(
	args
		.filter((a) => a.startsWith('--'))
		.map((a) => {
			const [k, v = 'true'] = a.slice(2).split('=');
			return [k, v];
		})
);

if (positional.length < 2) {
	console.error(
		'Usage: node scripts/prepare-video.mjs <input.mp4> <clean-slug> [thumbSecond] [--start=0] [--end=180] [--crf=24]'
	);
	process.exit(1);
}

const inputPath = path.resolve(positional[0]);
const rawSlug = positional[1].toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
if (!rawSlug) {
	console.error('Invalid slug provided.');
	process.exit(1);
}
if (!fs.existsSync(inputPath)) {
	console.error(`Input file not found: ${inputPath}`);
	process.exit(1);
}

const outDir = path.resolve(process.cwd(), 'assets', 'videos-ready-upload');
const thumbDir = path.resolve(process.cwd(), 'public', 'thumbnails');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(thumbDir, { recursive: true });

const outputMp4 = path.join(outDir, `${rawSlug}.mp4`);
const outputThumb = path.join(thumbDir, `${rawSlug}.webp`);

const probeRaw = execFileSync(
	'ffprobe',
	[
		'-v',
		'error',
		'-select_streams',
		'v:0',
		'-show_entries',
		'stream=width,height,r_frame_rate',
		'-show_entries',
		'format=duration',
		'-of',
		'json',
		inputPath,
	],
	{ encoding: 'utf8' }
);
const probe = JSON.parse(probeRaw);
const stream = probe.streams?.[0] ?? {};
const inW = Number(stream.width ?? 1920);
const inH = Number(stream.height ?? 1080);
const totalDuration = Number(probe.format?.duration ?? 0);

const startSec = flags.start ? Number(flags.start) : 0;
const endSec = flags.end ? Number(flags.end) : null;
const crf = flags.crf ? Number(flags.crf) : 24;
const thumbSec = positional[2] ? Number(positional[2]) : Math.min(Math.max(1.5, totalDuration * 0.2), 8);

const ffmpegArgs = ['-y', '-v', 'warning'];
if (startSec > 0) ffmpegArgs.push('-ss', String(startSec));
ffmpegArgs.push('-i', inputPath);
if (endSec !== null && endSec > startSec) {
	ffmpegArgs.push('-t', String(endSec - startSec));
}
ffmpegArgs.push('-map', '0:v:0', '-map', '0:a:0?');

const maxLongSide = Math.max(inW, inH);
if (maxLongSide > 1920) {
	const vfScale = inW >= inH ? 'scale=1920:-2' : 'scale=1080:-2';
	ffmpegArgs.push('-vf', vfScale);
}

ffmpegArgs.push(
	'-c:v',
	'libx264',
	'-preset',
	'medium',
	'-crf',
	String(crf),
	'-pix_fmt',
	'yuv420p',
	'-profile:v',
	'high',
	'-level',
	'4.1',
	'-movflags',
	'+faststart',
	'-c:a',
	'aac',
	'-b:a',
	'128k',
	'-ar',
	'48000',
	outputMp4
);

console.log(`Encoding ${path.basename(inputPath)} -> assets/videos-ready-upload/${rawSlug}.mp4 ...`);
execFileSync('ffmpeg', ffmpegArgs, { stdio: 'inherit' });

execFileSync(
	'ffmpeg',
	[
		'-y',
		'-v',
		'error',
		'-ss',
		String(thumbSec),
		'-i',
		outputMp4,
		'-vframes',
		'1',
		'-c:v',
		'libwebp',
		'-quality',
		'84',
		outputThumb,
	],
	{ stdio: 'inherit' }
);

const outProbe = JSON.parse(
	execFileSync(
		'ffprobe',
		[
			'-v',
			'error',
			'-select_streams',
			'v:0',
			'-show_entries',
			'stream=width,height,r_frame_rate',
			'-show_entries',
			'format=duration',
			'-of',
			'json',
			outputMp4,
		],
		{ encoding: 'utf8' }
	)
);
const outStream = outProbe.streams?.[0] ?? {};
const dur = Number(outProbe.format?.duration ?? 0);
const mins = Math.floor(dur / 60);
const secs = Math.floor(dur % 60);
const [fpsNum = 30, fpsDen = 1] = String(outStream.r_frame_rate ?? '30/1').split('/').map(Number);
const fps = Math.round(fpsNum / (fpsDen || 1));
const sizeMB = (fs.statSync(outputMp4).size / (1024 * 1024)).toFixed(2);

console.log('\nReady! Catalog metadata:');
console.log(
	JSON.stringify(
		{
			fileName: `${rawSlug}.mp4`,
			thumbnailPath: `/thumbnails/${rawSlug}.webp`,
			aspectRatio: outStream.width >= outStream.height ? '16:9' : '9:16',
			resolution: `${outStream.width} × ${outStream.height} · ${fps}fps`,
			durationSeconds: Number(dur.toFixed(2)),
			durationLabel: `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`,
			sizeMB: Number(sizeMB),
		},
		null,
		2
	)
);
