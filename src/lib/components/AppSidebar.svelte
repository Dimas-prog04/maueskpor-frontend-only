<script lang="ts">
	import { page } from '$app/state';
	import { navGroups } from '$lib/data/trade';
	import { t } from '$lib/i18n.svelte';

	import HomeIcon from '@lucide/svelte/icons/house';
	import FolderIcon from '@lucide/svelte/icons/folder';
	import UsersIcon from '@lucide/svelte/icons/users';
	import SettingsIcon from '@lucide/svelte/icons/settings';
	import BotIcon from '@lucide/svelte/icons/bot';
	import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';

	let modulesOpen = $state(false);

	const moduleHubs = [
		{ label: 'Trade Operations', href: '/trade-operations' },
		{ label: 'Commercial', href: '/commercial' },
		{ label: 'Fulfillment', href: '/fulfillment' },
		{ label: 'Insights', href: '/insights' },
		{ label: 'Workspace', href: '/workspace' },
		{ label: 'Admin', href: '/admin' }
	];

	const operationalGroups = navGroups.filter((group) =>
		['Trade Operations', 'Commercial', 'Fulfillment', 'Insights'].includes(group.label)
	);
	const workspaceGroup = navGroups.find((group) => group.label === 'Workspace');
	const adminGroup = navGroups.find((group) => group.label === 'Admin');

	function isActive(href: string) {
		return page.url.pathname === href || (href !== '/' && page.url.pathname.startsWith(`${href}/`));
	}

	function groupActive(group: (typeof navGroups)[number] | undefined, hubHref: string) {
		if (isActive(hubHref)) return true;
		return Boolean(group?.items.some((item) => isActive(item.href)));
	}

	let modulesActive = $derived(
		operationalGroups.some((group) => {
			const hub = moduleHubs.find((item) => item.label === group.label)?.href ?? '';
			return groupActive(group, hub);
		})
	);
	let chatActive = $derived(isActive('/chat'));
	let workspaceActive = $derived(!chatActive && groupActive(workspaceGroup, '/workspace'));
	let settingsActive = $derived(groupActive(adminGroup, '/admin') || isActive('/settings'));
</script>

<aside
	class="fixed inset-y-0 left-0 z-50 hidden w-20 flex-col items-center border-r border-slate-200 bg-white md:flex dark:border-slate-800 dark:bg-slate-950"
	aria-label={t('Navigasi utama')}
>
	<a href="/dashboard" class="flex h-20 w-full items-center justify-center border-b border-slate-100 dark:border-slate-800" aria-label="MauEkspor">
		<span class="grid size-10 place-items-center rounded-xl bg-indigo-600 text-sm font-bold tracking-tight text-white shadow-sm dark:bg-indigo-500">ME</span>
	</a>

	<nav class="flex flex-1 flex-col items-center gap-3 py-6">
		<a
			href="/dashboard"
			class={`group relative grid size-11 place-items-center rounded-xl transition-colors ${isActive('/dashboard') ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100'}`}
			aria-label={t('Dashboard')}
		>
			<HomeIcon class="size-5" strokeWidth={1.9} />
			<span class="pointer-events-none absolute left-14 z-50 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs font-medium text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100 dark:bg-slate-800 dark:text-slate-100">{t('Dashboard')}</span>
		</a>

		<div class="relative">
			<button
				type="button"
				class={`group relative grid size-11 place-items-center rounded-xl transition-colors ${modulesActive || modulesOpen ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100'}`}
				onclick={() => (modulesOpen = !modulesOpen)}
				aria-expanded={modulesOpen}
				aria-label={t('Modules')}
			>
				<FolderIcon class="size-5" strokeWidth={1.9} />
				{#if !modulesOpen}
					<span class="pointer-events-none absolute left-14 z-50 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs font-medium text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100 dark:bg-slate-800 dark:text-slate-100">{t('Modules')}</span>
				{/if}
			</button>

			{#if modulesOpen}
				<div class="absolute left-14 top-0 z-50 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-800 dark:bg-slate-900">
					<div class="px-3 pb-2 pt-2">
						<p class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">{t('Modules')}</p>
						<p class="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{t('Buka halaman utama modul dan pilih sub fitur yang dibutuhkan.')}</p>
					</div>
					<div class="grid gap-1">
						{#each moduleHubs as item (item.href)}
							<a
								href={item.href}
								onclick={() => (modulesOpen = false)}
								class={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive(item.href) ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300' : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800'}`}
							>
								<span>{t(item.label)}</span>
								<ArrowUpRightIcon class="size-4 text-slate-400 dark:text-slate-500" />
							</a>
						{/each}
					</div>
				</div>
			{/if}
		</div>

		<a
			href="/workspace"
			class={`group relative grid size-11 place-items-center rounded-xl transition-colors ${workspaceActive ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100'}`}
			aria-label={t('Workspace')}
		>
			<UsersIcon class="size-5" strokeWidth={1.9} />
			<span class="pointer-events-none absolute left-14 z-50 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs font-medium text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100 dark:bg-slate-800 dark:text-slate-100">{t('Workspace')}</span>
		</a>

		<a
			href="/chat"
			class={`group relative grid size-11 place-items-center rounded-xl transition-colors ${chatActive ? 'bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300' : 'text-slate-500 hover:bg-violet-50 hover:text-violet-600 dark:text-slate-400 dark:hover:bg-violet-950/40 dark:hover:text-violet-300'}`}
			aria-label={t('AI Copilot')}
		>
			<BotIcon class="size-5" strokeWidth={1.9} />
			<span class="pointer-events-none absolute left-14 z-50 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs font-medium text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100 dark:bg-slate-800 dark:text-slate-100">{t('AI Copilot')}</span>
		</a>

		<a
			href="/settings"
			class={`group relative grid size-11 place-items-center rounded-xl transition-colors ${settingsActive ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100'}`}
			aria-label={t('Settings')}
		>
			<SettingsIcon class="size-5" strokeWidth={1.9} />
			<span class="pointer-events-none absolute left-14 z-50 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs font-medium text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100 dark:bg-slate-800 dark:text-slate-100">{t('Settings')}</span>
		</a>
	</nav>

	<div class="mb-6 size-2 rounded-full bg-emerald-500" title="MauEkspor online"></div>
</aside>


<style>
	/* Color-only module accents: International trade categories */
	.grid.gap-1 > a:nth-child(1):hover { background-color: rgb(236 254 255); color: rgb(14 116 144); }
	.grid.gap-1 > a:nth-child(2):hover { background-color: rgb(236 253 245); color: rgb(4 120 87); }
	.grid.gap-1 > a:nth-child(3):hover { background-color: rgb(255 251 235); color: rgb(180 83 9); }
	.grid.gap-1 > a:nth-child(4):hover { background-color: rgb(245 243 255); color: rgb(109 40 217); }
	.grid.gap-1 > a:nth-child(5):hover { background-color: rgb(240 249 255); color: rgb(3 105 161); }
	.grid.gap-1 > a:nth-child(6):hover { background-color: rgb(255 241 242); color: rgb(190 18 60); }

	:global(html.dark) .grid.gap-1 > a:nth-child(1):hover { background-color: rgb(8 51 68); color: rgb(103 232 249); }
	:global(html.dark) .grid.gap-1 > a:nth-child(2):hover { background-color: rgb(2 44 34); color: rgb(110 231 183); }
	:global(html.dark) .grid.gap-1 > a:nth-child(3):hover { background-color: rgb(69 26 3); color: rgb(252 211 77); }
	:global(html.dark) .grid.gap-1 > a:nth-child(4):hover { background-color: rgb(46 16 101); color: rgb(196 181 253); }
	:global(html.dark) .grid.gap-1 > a:nth-child(5):hover { background-color: rgb(8 47 73); color: rgb(125 211 252); }
	:global(html.dark) .grid.gap-1 > a:nth-child(6):hover { background-color: rgb(76 5 25); color: rgb(253 164 175); }
</style>
