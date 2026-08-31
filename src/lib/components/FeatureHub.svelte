<script lang="ts">
	import AppShell from '$lib/components/AppShell.svelte';
	import type { FeatureHub } from '$lib/data/feature-hubs';
	import { i18n, t } from '$lib/i18n.svelte';
	import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
	import MoreHorizontalIcon from '@lucide/svelte/icons/ellipsis';

	let { hub }: { hub: FeatureHub } = $props();

	function copy(value: { id: string; en: string }) {
		return value[i18n.locale];
	}
</script>

<svelte:head>
	<title>{t(hub.label)} | MauEkspor</title>
</svelte:head>

<AppShell title={hub.label} eyebrow={i18n.locale === 'id' ? 'MauEkspor workspace' : 'MauEkspor workspace'}>
	<section class="flex flex-col justify-between gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-end dark:border-slate-800">
		<div class="max-w-3xl">
			<p class="text-sm font-medium text-indigo-600">{copy(hub.eyebrow)}</p>
			<h2 class="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">{copy(hub.headline)}</h2>
			<p class="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">{copy(hub.description)}</p>
		</div>

		<div class="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
			<div class="grid size-10 place-items-center rounded-lg bg-indigo-50 text-sm font-semibold text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-300">
				{hub.items.length}
			</div>
			<div>
				<p class="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">{i18n.locale === 'id' ? 'Sub fitur' : 'Sub features'}</p>
				<p class="mt-0.5 text-sm font-medium text-slate-700 dark:text-slate-200">{i18n.locale === 'id' ? 'Tersedia pada modul ini' : 'Available in this module'}</p>
			</div>
		</div>
	</section>

	<section aria-label={i18n.locale === 'id' ? 'Daftar sub fitur' : 'Sub feature list'}>
		<div class="feature-grid">
			{#each hub.items as item, index (item.href)}
				<a class="feature-card group" href={item.href} aria-label={`${t(item.label)} — ${copy(item.description)}`}>
					<div class="flex items-start justify-between gap-4">
						<div>
							<p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-600">
								{i18n.locale === 'id' ? 'Sub fitur' : 'Sub feature'} {String(index + 1).padStart(2, '0')}
							</p>
							<h3 class="mt-3 text-lg font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-300">{t(item.label)}</h3>
						</div>
						<span class="grid size-9 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-400 transition-colors group-hover:border-indigo-200 group-hover:bg-indigo-50 group-hover:text-indigo-600 dark:border-slate-700 dark:group-hover:border-indigo-800 dark:group-hover:bg-indigo-950/40">
							<MoreHorizontalIcon class="size-4" />
						</span>
					</div>

					<p class="mt-5 min-h-[72px] text-sm leading-6 text-slate-500 dark:text-slate-400">{copy(item.description)}</p>

					<div class="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold dark:border-slate-800">
						<span class="text-slate-500 transition-colors group-hover:text-indigo-600 dark:text-slate-400">{i18n.locale === 'id' ? 'Buka fitur' : 'Open feature'}</span>
						<ArrowUpRightIcon class="size-4 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-600" />
					</div>
				</a>
			{/each}
		</div>
	</section>
</AppShell>

<style>
	.feature-grid {
		display: grid;
		grid-template-columns: repeat(1, minmax(0, 1fr));
		gap: 16px;
		padding: 2px 0 28px;
	}

	.feature-card {
		display: flex;
		min-height: 230px;
		flex-direction: column;
		justify-content: space-between;
		border: 1px solid rgb(226 232 240);
		border-radius: 14px;
		background: #ffffff;
		padding: 20px;
		box-shadow: 0 1px 2px rgb(15 23 42 / 0.035), 0 1px 3px rgb(15 23 42 / 0.045);
		transition: border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;
	}

	.feature-card:hover {
		border-color: rgb(191 219 254);
		box-shadow: 0 8px 22px rgb(15 23 42 / 0.07);
		transform: translateY(-2px);
	}


	/* Vibrant functional accents — color only, no layout changes. */
	.feature-card:nth-child(6n + 1) { --feature-accent: 8 145 178; --feature-soft: 236 254 255; --feature-dark: 103 232 249; }
	.feature-card:nth-child(6n + 2) { --feature-accent: 124 58 237; --feature-soft: 245 243 255; --feature-dark: 196 181 253; }
	.feature-card:nth-child(6n + 3) { --feature-accent: 217 119 6; --feature-soft: 255 251 235; --feature-dark: 252 211 77; }
	.feature-card:nth-child(6n + 4) { --feature-accent: 5 150 105; --feature-soft: 236 253 245; --feature-dark: 110 231 183; }
	.feature-card:nth-child(6n + 5) { --feature-accent: 2 132 199; --feature-soft: 240 249 255; --feature-dark: 125 211 252; }
	.feature-card:nth-child(6n + 6) { --feature-accent: 225 29 72; --feature-soft: 255 241 242; --feature-dark: 253 164 175; }

	.feature-card > div:first-child p { color: rgb(var(--feature-accent)); }
	.feature-card:hover { border-color: rgb(var(--feature-accent) / 0.30); }
	.feature-card:hover h3 { color: rgb(var(--feature-accent)); }
	.feature-card:hover > div:first-child span {
		border-color: rgb(var(--feature-accent) / 0.24);
		background-color: rgb(var(--feature-soft));
		color: rgb(var(--feature-accent));
	}
	.feature-card:hover > div:last-child span,
	.feature-card:hover > div:last-child :global(svg) { color: rgb(var(--feature-accent)); }

	:global(html.dark) .feature-card > div:first-child p { color: rgb(var(--feature-dark)); }
	:global(html.dark) .feature-card:hover { border-color: rgb(var(--feature-accent) / 0.58); }
	:global(html.dark) .feature-card:hover h3,
	:global(html.dark) .feature-card:hover > div:last-child span,
	:global(html.dark) .feature-card:hover > div:last-child :global(svg) { color: rgb(var(--feature-dark)); }
	:global(html.dark) .feature-card:hover > div:first-child span {
		border-color: rgb(var(--feature-accent) / 0.45);
		background-color: rgb(var(--feature-accent) / 0.12);
		color: rgb(var(--feature-dark));
	}

	@media (min-width: 700px) {
		.feature-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
		.feature-card:nth-child(even) { transform: translateY(12px); }
		.feature-card:nth-child(even):hover { transform: translateY(10px); }
	}

	@media (min-width: 1180px) {
		.feature-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
	}

	:global(html.dark) .feature-card {
		border-color: rgb(30 41 59);
		background: rgb(15 23 42);
	}

	:global(html.dark) .feature-card:hover {
		border-color: rgb(30 64 175);
		box-shadow: 0 10px 24px rgb(0 0 0 / 0.18);
	}
</style>
