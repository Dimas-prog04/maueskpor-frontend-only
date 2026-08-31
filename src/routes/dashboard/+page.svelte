<script lang="ts">
	import AppShell from '$lib/components/AppShell.svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { Card, CardContent } from '$lib/components/ui/card/index.js';
	import * as Table from '$lib/components/ui/table/index.js';
	import {
		businessProfiles as seedProfiles,
		exportAnalyses as seedAnalyses,
		projects as seedProjects,
		products as seedProducts,
		buyerRequests as seedRequests
	} from '$lib/data/trade';
	import { listBusinessProfiles, getDashboardSummary } from '$lib/api/business-profile';
	import { listExportAnalyses } from '$lib/api/export-analysis';
	import { listTradeProjects } from '$lib/api/trade-projects';
	import { listProducts } from '$lib/api/products';
	import { listBuyerRequests } from '$lib/api/buyer-requests';
	import { createRemoteList } from '$lib/api/remote-list.svelte';
	import { currency } from '$lib/utils/format';
	import { t } from '$lib/i18n.svelte';

	import PlusIcon from '@lucide/svelte/icons/plus';
	import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
	import PackageIcon from '@lucide/svelte/icons/package';
	import ChartNoAxesCombinedIcon from '@lucide/svelte/icons/chart-no-axes-combined';
	import WalletCardsIcon from '@lucide/svelte/icons/wallet-cards';
	import MessagesSquareIcon from '@lucide/svelte/icons/messages-square';

	let profiles = createRemoteList(listBusinessProfiles, seedProfiles);
	let projects = createRemoteList(listTradeProjects, seedProjects);
	let products = createRemoteList(listProducts, seedProducts);
	let exportAnalyses = createRemoteList(listExportAnalyses, seedAnalyses);
	let buyerRequests = createRemoteList(listBuyerRequests, seedRequests);

	let hasProfile = $state(true);

	$effect(() => {
		profiles.load();
		projects.load();
		products.load();
		exportAnalyses.load();
		buyerRequests.load();
		getDashboardSummary()
			.then((response) => {
				hasProfile = response.data.has_business_profile;
			})
			.catch(() => {});
	});

	let pipelineValue = $derived(projects.items.reduce((sum, project) => sum + (project.value ?? 0), 0));
	let avgConfidence = $derived(
		exportAnalyses.items.length
			? Math.round(exportAnalyses.items.reduce((sum, item) => sum + (item.confidence ?? 0), 0) / exportAnalyses.items.length)
			: 0
	);
	let newBuyerRequests = $derived(buyerRequests.items.filter((request) => request.status === 'New').length);

	const tabs = [
		{ label: 'Overview', href: '/dashboard', active: true },
		{ label: 'Active Tasks', href: '/tasks', active: false },
		{ label: 'Analytics', href: '/analytics', active: false },
		{ label: 'Settings', href: '/settings', active: false }
	];
</script>

<svelte:head>
	<title>{t('Proyek Dashboard')} | MauEkspor</title>
</svelte:head>

<AppShell title="Proyek Dashboard" eyebrow={t('MauEkspor workspace')}>
	<section class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
		<div>
			<p class="text-sm font-medium text-indigo-600">{t('Performance overview')}</p>
			<h2 class="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
				{t('Ringkasan aktivitas ekspor')}
			</h2>
			<p class="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
				{t('Pantau proyek, analisis pasar, pipeline, dan permintaan pembeli dari satu workspace yang ringkas.')}
			</p>
		</div>

		<Button href="/trade-projects/new" class="w-fit">
			<PlusIcon class="size-4" />
			{t('Proyek Baru')}
		</Button>
	</section>

	<nav class="overflow-x-auto border-b border-slate-200 dark:border-slate-800" aria-label={t('Navigasi dashboard')}>
		<div class="flex min-w-max gap-7">
			{#each tabs as tab (tab.href)}
				<a
					href={tab.href}
					class={`border-b-2 px-1 pb-3 text-sm font-medium transition-colors ${tab.active ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}`}
				>
					{t(tab.label)}
				</a>
			{/each}
		</div>
	</nav>

	{#if !hasProfile}
		<section class="flex flex-col justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:flex-row sm:items-center dark:border-amber-900/60 dark:bg-amber-950/20">
			<div>
				<p class="text-sm font-semibold text-slate-900 dark:text-white">{t('Lengkapi profil bisnis')}</p>
				<p class="mt-1 text-sm text-slate-500 dark:text-slate-400">{t('Tambahkan data bisnis dan sertifikasi sebelum menjalankan analisis ekspor baru.')}</p>
			</div>
			<Button href="/business-profile" variant="outline" size="sm" class="shrink-0 border-amber-300 text-amber-700 dark:border-amber-800 dark:text-amber-300">
				{t('Buka profil')}
			</Button>
		</section>
	{/if}

	<section class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label={t('Metrik utama')}>
		<a href="/products" class="group">
			<Card class="h-full transition-colors group-hover:border-cyan-200 dark:group-hover:border-cyan-900">
				<CardContent class="p-5">
					<div class="flex items-start justify-between gap-4">
						<div>
							<p class="text-sm font-medium text-slate-500 dark:text-slate-400">{t('Produk')}</p>
							<p class="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">{products.items.length}</p>
						</div>
						<span class="grid size-9 place-items-center rounded-lg bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300"><PackageIcon class="size-4" /></span>
					</div>
					<div class="mt-4 flex items-center gap-2 text-xs">
						<span class="font-semibold text-emerald-600 dark:text-emerald-400">+8%</span>
						<span class="text-slate-400">{products.items.filter((product) => product.status === 'Enriched').length} {t('ter-enrich')}</span>
					</div>
				</CardContent>
			</Card>
		</a>

		<a href="/export-analysis" class="group">
			<Card class="h-full transition-colors group-hover:border-violet-200 dark:group-hover:border-violet-900">
				<CardContent class="p-5">
					<div class="flex items-start justify-between gap-4">
						<div>
							<p class="text-sm font-medium text-slate-500 dark:text-slate-400">{t('Analisis Pasar')}</p>
							<p class="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">{exportAnalyses.items.length}</p>
						</div>
						<span class="grid size-9 place-items-center rounded-lg bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300"><ChartNoAxesCombinedIcon class="size-4" /></span>
					</div>
					<div class="mt-4 flex items-center gap-2 text-xs">
						<span class="font-semibold text-emerald-600 dark:text-emerald-400">+5%</span>
						<span class="text-slate-400">{t('rata-rata')} {avgConfidence}% {t('keyakinan')}</span>
					</div>
				</CardContent>
			</Card>
		</a>

		<a href="/costing" class="group">
			<Card class="h-full transition-colors group-hover:border-amber-200 dark:group-hover:border-amber-900">
				<CardContent class="p-5">
					<div class="flex items-start justify-between gap-4">
						<div class="min-w-0">
							<p class="text-sm font-medium text-slate-500 dark:text-slate-400">{t('Nilai Pipeline')}</p>
							<p class="mt-3 break-words [overflow-wrap:anywhere] text-2xl font-semibold leading-tight tracking-tight sm:text-3xl text-slate-900 dark:text-white">{currency.format(pipelineValue)}</p>
						</div>
						<span class="grid size-9 shrink-0 place-items-center rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"><WalletCardsIcon class="size-4" /></span>
					</div>
					<div class="mt-4 flex items-center gap-2 text-xs">
						<span class="font-semibold text-emerald-600 dark:text-emerald-400">+11%</span>
						<span class="text-slate-400">{projects.items.length} {t('proyek aktif')}</span>
					</div>
				</CardContent>
			</Card>
		</a>

		<a href="/buyer-requests" class="group">
			<Card class="h-full transition-colors group-hover:border-teal-200 dark:group-hover:border-teal-900">
				<CardContent class="p-5">
					<div class="flex items-start justify-between gap-4">
						<div>
							<p class="text-sm font-medium text-slate-500 dark:text-slate-400">{t('Permintaan Pembeli')}</p>
							<p class="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">{buyerRequests.items.length}</p>
						</div>
						<span class="grid size-9 place-items-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300"><MessagesSquareIcon class="size-4" /></span>
					</div>
					<div class="mt-4 flex items-center gap-2 text-xs">
						<span class="font-semibold text-emerald-600 dark:text-emerald-400">+3%</span>
						<span class="text-slate-400">{newBuyerRequests} {t('permintaan baru')}</span>
					</div>
				</CardContent>
			</Card>
		</a>
	</section>

	<section class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
		<div class="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6 dark:border-slate-800">
			<div>
				<h3 class="text-base font-semibold text-slate-900 dark:text-white">{t('Proyek Terbaru')}</h3>
				<p class="mt-1 text-sm text-slate-500 dark:text-slate-400">{t('Proyek ekspor dengan aktivitas dan progres terbaru.')}</p>
			</div>
			<a href="/trade-projects" class="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400">
				{t('Lihat semua')}
				<ArrowUpRightIcon class="size-4" />
			</a>
		</div>

		{#if projects.items.length > 0}
			<Table.Root>
				<Table.Header>
					<Table.Row class="hover:bg-transparent dark:hover:bg-transparent">
						<Table.Head>{t('Project')}</Table.Head>
						<Table.Head>{t('Buyer')}</Table.Head>
						<Table.Head>{t('Status')}</Table.Head>
						<Table.Head>{t('Progress')}</Table.Head>
						<Table.Head>{t('ETA')}</Table.Head>
						<Table.Head class="text-right">{t('Action')}</Table.Head>
					</Table.Row>
				</Table.Header>
				<Table.Body>
					{#each projects.items.slice(0, 6) as project (project.id)}
						<Table.Row>
							<Table.Cell>
								<div class="min-w-[220px]">
									<a href={`/trade-projects/${project.id}`} class="font-medium text-slate-800 hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400">{project.name}</a>
									<p class="mt-1 text-xs text-slate-400">{project.product} · {project.country}</p>
								</div>
							</Table.Cell>
							<Table.Cell class="text-sm text-slate-600 dark:text-slate-300">{project.buyer}</Table.Cell>
							<Table.Cell>
								<span class="inline-flex rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300">{project.stage}</span>
							</Table.Cell>
							<Table.Cell>
								<div class="flex min-w-[150px] items-center gap-3">
									<div class="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
										<div class="h-full rounded-full bg-cyan-500" style={`width:${Math.min(100, Math.max(0, project.readiness ?? 0))}%`}></div>
									</div>
									<span class="w-9 text-right text-xs font-medium text-slate-500">{project.readiness}%</span>
								</div>
							</Table.Cell>
							<Table.Cell class="text-sm text-slate-500">{project.eta}</Table.Cell>
							<Table.Cell class="text-right">
								<a href={`/trade-projects/${project.id}`} class="inline-flex size-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800">
									<ArrowUpRightIcon class="size-4" />
									<span class="sr-only">{t('Buka proyek')}</span>
								</a>
							</Table.Cell>
						</Table.Row>
					{/each}
				</Table.Body>
			</Table.Root>
		{:else}
			<div class="px-6 py-14 text-center">
				<p class="text-sm font-medium text-slate-700 dark:text-slate-200">{t('Belum ada proyek ekspor.')}</p>
				<p class="mt-1 text-xs text-slate-400">{t('Buat proyek baru untuk mulai memantau progres di dashboard.')}</p>
			</div>
		{/if}
	</section>
</AppShell>
