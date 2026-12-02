import type { APIRoute } from 'astro';

// sitemap 由 @astrojs/sitemap 在构建结束时生成索引 /sitemap-index.xml。
// 页面数超过单文件上限时会被拆成多个子 sitemap（sitemap-0.xml、sitemap-1.xml…），
// 索引已覆盖这种拆分，因此 robots.txt 指向索引即可兼容任意数量的子 sitemap，
// 不要硬编码某个子文件。
// site 来自 astro.config.mjs，类型上可为空：未配置时省略 Sitemap 行而不是抛错。
export const GET: APIRoute = ({ site }) => {
	const sitemapUrl = site ? new URL('sitemap-index.xml', site).href : '';

	const body = [
		'User-agent: *',
		'Allow: /',
		sitemapUrl ? `\nSitemap: ${sitemapUrl}` : '',
	]
		.join('\n')
		.trim();

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
		},
	});
};
