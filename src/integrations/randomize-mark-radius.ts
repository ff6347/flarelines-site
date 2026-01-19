// ABOUTME: Astro integration that randomizes border-radius on <mark> elements
// ABOUTME: Creates organic, hand-drawn look by varying radius values at build time

import type { AstroIntegration } from "astro";
import { readFile, writeFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

// Base values from global.css: border-radius: 0.8em 0.5em
const BASE_RADIUS_1 = 0.8;
const BASE_RADIUS_2 = 0.5;
const VARIATION = 0.15; // +/- variation range

function randomInRange(base: number, variation: number): number {
	const min = base - variation;
	const max = base + variation;
	return Math.round((min + Math.random() * (max - min)) * 100) / 100;
}

function generateRandomRadius(): string {
	const r1 = randomInRange(BASE_RADIUS_1, VARIATION);
	const r2 = randomInRange(BASE_RADIUS_2, VARIATION);
	return `${r1}em ${r2}em`;
}

function processHtml(html: string): string {
	// Match <mark> tags and add inline border-radius style
	return html.replace(/<mark([^>]*)>/g, (_match, attrs: string) => {
		const radius = generateRandomRadius();

		// Check if there's already a style attribute
		if (attrs.includes("style=")) {
			// Append to existing style
			return attrs.replace(
				/style="([^"]*)"/,
				`style="$1; border-radius: ${radius}"`,
			);
		}

		// Add new style attribute
		return `<mark${attrs} style="border-radius: ${radius}">`;
	});
}

async function findHtmlFiles(dir: string): Promise<string[]> {
	const files: string[] = [];
	const entries = await readdir(dir, { withFileTypes: true });

	for (const entry of entries) {
		const fullPath = join(dir, entry.name);
		if (entry.isDirectory()) {
			files.push(...(await findHtmlFiles(fullPath)));
		} else if (entry.name.endsWith(".html")) {
			files.push(fullPath);
		}
	}

	return files;
}

export function randomizeMarkRadius(): AstroIntegration {
	return {
		name: "randomize-mark-radius",
		hooks: {
			"astro:build:done": async ({ dir }) => {
				const outDir = fileURLToPath(dir);
				const htmlFiles = await findHtmlFiles(outDir);

				for (const file of htmlFiles) {
					const content = await readFile(file, "utf-8");
					const processed = processHtml(content);
					await writeFile(file, processed);
				}

				console.log(
					`[randomize-mark-radius] Processed ${htmlFiles.length} HTML files`,
				);
			},
		},
	};
}
