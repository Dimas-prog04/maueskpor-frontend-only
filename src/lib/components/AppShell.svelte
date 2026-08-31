<script lang="ts">
	import { page } from '$app/state';
	import AppSidebar from '$lib/components/AppSidebar.svelte';
	import * as Dialog from '$lib/components/ui/dialog/index.js';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu/index.js';
	import * as Sheet from '$lib/components/ui/sheet/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import { featureHubList } from '$lib/data/feature-hubs';
	import {
		apiKeys,
		auditEvents,
		automationRules,
		billingRecords,
		businessProfiles,
		buyerRequests,
		buyers,
		calendarEvents,
		chatConversations,
		educationalModules,
		exportAnalyses,
		fileAssets,
		forwarders,
		integrations,
		knowledgeArticles,
		messageThreads,
		navItems,
		products,
		projects,
		suppliers,
		supportTickets,
		teamMembers,
		templates,
		tradeReports,
		userAccounts,
		workTasks
	} from '$lib/data/trade';
	import { getUser, logout, fetchSession } from '$lib/stores/session.svelte';
	import { getTheme, toggleTheme } from '$lib/stores/theme.svelte';
	import { listNotifications } from '$lib/api/notifications';
	import { i18n, t, toggleLocale } from '$lib/i18n.svelte';

	import SearchIcon from '@lucide/svelte/icons/search';
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import BellIcon from '@lucide/svelte/icons/bell';
	import MenuIcon from '@lucide/svelte/icons/menu';
	import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
	import LogOutIcon from '@lucide/svelte/icons/log-out';
	import MoonIcon from '@lucide/svelte/icons/moon';
	import SunIcon from '@lucide/svelte/icons/sun';
	import SettingsIcon from '@lucide/svelte/icons/settings';
	import FolderIcon from '@lucide/svelte/icons/folder';
	import HomeIcon from '@lucide/svelte/icons/house';
	import UsersIcon from '@lucide/svelte/icons/users';
	import BotIcon from '@lucide/svelte/icons/bot';
	import ActivityIcon from '@lucide/svelte/icons/activity';

	let { title = 'Overview', eyebrow = 'MauEkspor workspace', children } = $props();
	let commandOpen = $state(false);
	let commandQuery = $state('');
	let mobileMenuOpen = $state(false);
	let loggingOut = $state(false);
	let unreadCount = $state(0);
	const activityCount = auditEvents.length;
	let liveResults = $state<{ label: string; href: string; group: string; sub?: string }[]>([]);

	const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1';
	const moduleHubs = [
		{ label: 'Trade Operations', href: '/trade-operations' },
		{ label: 'Commercial', href: '/commercial' },
		{ label: 'Fulfillment', href: '/fulfillment' },
		{ label: 'Insights', href: '/insights' },
		{ label: 'Workspace', href: '/workspace' },
		{ label: 'Admin', href: '/admin' }
	];

	let activeFeatureHub = $derived(
		featureHubList.find((hub) =>
			hub.items.some(
				(item) => page.url.pathname === item.href || page.url.pathname.startsWith(`${item.href}/`)
			)
		)
	);

	$effect(() => {
		fetchSession();
	});

	let user = $derived(getUser());
	let theme = $derived(getTheme());
	let initials = $derived(
		(user?.name ?? 'MauEkspor')
			.split(' ')
			.map((part) => part[0])
			.slice(0, 2)
			.join('')
			.toUpperCase()
	);

	async function handleLogout() {
		loggingOut = true;
		await logout();
		window.location.href = '/login';
	}

	function trGroup(group: string) {
		const map: Record<string, string> = {
			Navigation: 'Navigasi',
			'Trade Project': 'Proyek Dagang',
			Product: 'Produk',
			Buyer: 'Pembeli',
			Supplier: 'Pemasok',
			Task: 'Tugas',
			Report: 'Laporan',
			Integration: 'Integrasi',
			Template: 'Template',
			Automation: 'Automasi',
			Knowledge: 'Pengetahuan',
			Calendar: 'Kalender',
			File: 'File',
			Message: 'Pesan',
			Billing: 'Tagihan',
			Support: 'Dukungan',
			'API Key': 'Kunci API',
			'Business Profile': 'Profil Bisnis',
			User: 'Pengguna',
			'Buyer Request': 'Permintaan Pembeli',
			Forwarder: 'Forwarder',
			Educational: 'Edukasi',
			Chat: 'Chat',
			'Export Analysis': 'Analisis Ekspor'
		};
		return t(map[group] ?? group);
	}

	let commands = $derived([
		...navItems.map((item) => ({ label: item.label, href: item.href, group: 'Navigation' })),
		...projects.map((project) => ({ label: project.name, href: `/trade-projects/${project.id}`, group: 'Trade Project' })),
		...products.map((product) => ({ label: product.name, href: `/products/${product.id}`, group: 'Product' })),
		...buyers.map((buyer) => ({ label: buyer.name, href: `/buyers/${buyer.id}`, group: 'Buyer' })),
		...suppliers.map((supplier) => ({ label: supplier.name, href: `/suppliers/${supplier.id}`, group: 'Supplier' })),
		...workTasks.map((task) => ({ label: task.title, href: `/tasks/${task.id}`, group: 'Task' })),
		...tradeReports.map((report) => ({ label: report.title, href: `/reports/${report.id}`, group: 'Report' })),
		...integrations.map((integration) => ({ label: integration.name, href: '/integrations', group: 'Integration' })),
		...templates.map((template) => ({ label: template.title, href: '/templates', group: 'Template' })),
		...automationRules.map((rule) => ({ label: rule.name, href: '/automations', group: 'Automation' })),
		...knowledgeArticles.map((article) => ({ label: article.title, href: '/knowledge', group: 'Knowledge' })),
		...calendarEvents.map((event) => ({ label: event.title, href: '/calendar', group: 'Calendar' })),
		...fileAssets.map((file) => ({ label: file.name, href: '/files', group: 'File' })),
		...messageThreads.map((thread) => ({ label: thread.subject, href: '/messages', group: 'Message' })),
		...billingRecords.map((record) => ({ label: `${record.plan} plan`, href: '/billing', group: 'Billing' })),
		...supportTickets.map((ticket) => ({ label: ticket.subject, href: '/support', group: 'Support' })),
		...apiKeys.map((key) => ({ label: key.name, href: '/api-keys', group: 'API Key' })),
		...businessProfiles.map((profile) => ({ label: profile.companyName, href: '/business-profile', group: 'Business Profile' })),
		...userAccounts.map((account) => ({ label: account.fullName, href: `/users/${account.id}`, group: 'User' })),
		...buyerRequests.map((request) => ({ label: request.subject, href: `/buyer-requests/${request.id}`, group: 'Buyer Request' })),
		...forwarders.map((forwarder) => ({ label: forwarder.name, href: `/forwarders/${forwarder.id}`, group: 'Forwarder' })),
		...educationalModules.map((module) => ({ label: module.title, href: '/educational', group: 'Educational' })),
		...chatConversations.map((chat) => ({ label: chat.title, href: '/chat', group: 'Chat' })),
		...exportAnalyses.map((analysis) => ({ label: `${analysis.productName} - ${analysis.destination}`, href: `/export-analysis/${analysis.id}`, group: 'Export Analysis' })),
		...teamMembers.map((member) => ({ label: member.name, href: '/team', group: 'Team' }))
	]);

	let filteredCommands = $derived<{ label: string; href: string; group: string; sub?: string }[]>([
		...liveResults,
		...commands
			.filter((item) => item.label.toLowerCase().includes(commandQuery.trim().toLowerCase()))
			.slice(0, Math.max(0, 10 - liveResults.length))
	]);

	$effect(() => {
		async function refreshNotifications() {
			try {
				const res = await listNotifications();
				unreadCount = res.data.filter((notification) => notification.status === 'Unread').length;
			} catch {
				unreadCount = 0;
			}
		}

		refreshNotifications();
		const timer = setInterval(refreshNotifications, 30_000);
		return () => clearInterval(timer);
	});

	let searchTimer: ReturnType<typeof setTimeout> | undefined;
	$effect(() => {
		const query = commandQuery.trim();
		if (query.length < 2) {
			liveResults = [];
			return;
		}

		clearTimeout(searchTimer);
		searchTimer = setTimeout(async () => {
			try {
				const response = await fetch(`${API_BASE}/search/?q=${encodeURIComponent(query)}`, { credentials: 'include' });
				if (response.ok) {
					const body = await response.json();
					liveResults = (body.data ?? []) as typeof liveResults;
				}
			} catch {
				liveResults = [];
			}
		}, 250);
	});
</script>

<svelte:window
	onkeydown={(event) => {
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
			event.preventDefault();
			commandOpen = true;
		}
	}}
/>

<div class="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
	<AppSidebar />

	<div class="min-h-screen md:pl-20">
		<header class="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
			<div class="flex min-h-20 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
				<div class="flex min-w-0 items-center gap-3">
					<button
						type="button"
						class="grid size-10 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-800 md:hidden dark:border-slate-800 dark:hover:bg-slate-900 dark:hover:text-slate-100"
						onclick={() => (mobileMenuOpen = true)}
						aria-label={t('Buka navigasi')}
					>
						<MenuIcon class="size-5" />
					</button>

					<div class="min-w-0">
						<p class="truncate text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">{eyebrow}</p>
						<h1 class="truncate text-lg font-semibold tracking-tight text-slate-900 sm:text-xl dark:text-white">{t(title)}</h1>
					</div>
				</div>

				<div class="flex items-center gap-1.5 sm:gap-2">
					<!-- Theme: compact icon button like the reference -->
					<button
						type="button"
						class="grid size-9 shrink-0 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
						onclick={toggleTheme}
						aria-label={theme === 'dark' ? t('Tema terang') : t('Tema gelap')}
						title={theme === 'dark' ? t('Tema terang') : t('Tema gelap')}
					>
						{#if theme === 'dark'}
							<SunIcon class="size-[18px]" strokeWidth={1.9} />
						{:else}
							<MoonIcon class="size-[18px]" strokeWidth={1.9} />
						{/if}
					</button>

					<!-- Language -->
					<button
						type="button"
						class="hidden h-9 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 transition-colors hover:bg-slate-50 sm:inline-flex dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
						onclick={toggleLocale}
						aria-label={i18n.locale === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
						title={i18n.locale === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
					>
						<span class="font-semibold">{i18n.locale === 'id' ? 'EN' : 'ID'}</span>
						<span>{i18n.locale === 'id' ? 'English' : 'Indonesia'}</span>
					</button>

					<!-- Search -->
					<button
						type="button"
						class="hidden h-9 shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 md:inline-flex dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
						onclick={() => (commandOpen = true)}
					>
						<SearchIcon class="size-4" strokeWidth={1.9} />
						<span>{t('Search')}</span>
						<kbd class="ml-0.5 rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-400 dark:border-slate-700 dark:bg-slate-900">⌘K</kbd>
					</button>

					<button
						type="button"
						class="grid size-9 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 md:hidden dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900"
						onclick={() => (commandOpen = true)}
						aria-label={t('Search')}
					>
						<SearchIcon class="size-[18px]" />
					</button>

					<!-- Notifications with real unread count -->
					<a
						href="/notifications"
						class="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 sm:px-3 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
						aria-label={unreadCount > 0 ? `${t('Notifications')}: ${unreadCount} unread` : t('Notifications')}
					>
						<BellIcon class="size-4" strokeWidth={1.9} />
						<span class="hidden xl:inline">{t('Notifications')}</span>
						{#if unreadCount > 0}
							<span class="grid h-[18px] min-w-[18px] place-items-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold leading-none text-white dark:bg-indigo-500">
								{unreadCount > 99 ? '99+' : unreadCount}
							</span>
						{/if}
					</a>

					<!-- Activity center -->
					<a
						href="/audit"
						class="hidden h-9 shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 lg:inline-flex dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
					>
						<ActivityIcon class="size-4" strokeWidth={1.9} />
						<span>{t('Activity')}</span>
						{#if activityCount > 0}
							<span class="grid h-[18px] min-w-[18px] place-items-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold leading-none text-white dark:bg-indigo-500">{activityCount > 99 ? '99+' : activityCount}</span>
						{/if}
					</a>

					<!-- Project shortcuts -->
					<a
						href="/trade-projects"
						class="hidden h-9 shrink-0 items-center rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 xl:inline-flex dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
					>
						{t('View projects')}
					</a>

					<a
						href="/trade-projects/new"
						class="hidden h-9 shrink-0 items-center rounded-lg bg-indigo-600 px-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 xl:inline-flex dark:bg-indigo-500 dark:hover:bg-indigo-400"
					>
						{t('New project')}
					</a>

					<!-- Auth: show Masuk when signed out, compact profile when signed in -->
					{#if user}
						<DropdownMenu.Root>
							<DropdownMenu.Trigger>
								{#snippet child({ props })}
									<button
										{...props}
										type="button"
										class="flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white p-1 pr-2 text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900"
									>
										<span class="grid size-7 place-items-center rounded-full bg-indigo-600 text-[10px] font-semibold text-white dark:bg-indigo-500">{initials}</span>
										<ChevronDownIcon class="hidden size-3.5 text-slate-400 sm:block" />
									</button>
								{/snippet}
							</DropdownMenu.Trigger>
							<DropdownMenu.Content align="end" sideOffset={8} class="w-60 rounded-xl border-slate-200 p-1.5 shadow-lg dark:border-slate-800">
								<DropdownMenu.Label class="px-2.5 py-2">
									<p class="truncate text-sm font-semibold text-slate-900 dark:text-white">{user?.name ?? 'MauEkspor User'}</p>
									<p class="mt-0.5 truncate text-xs font-normal text-slate-500">{user?.email ?? t('Workspace account')}</p>
								</DropdownMenu.Label>
								<DropdownMenu.Separator />
								<DropdownMenu.Item>
									{#snippet child({ props })}
										<a {...props} href="/settings"><SettingsIcon class="size-4" />{t('Settings')}</a>
									{/snippet}
								</DropdownMenu.Item>
								<DropdownMenu.Separator />
								<DropdownMenu.Item disabled={loggingOut} onclick={handleLogout}>
									<LogOutIcon class="size-4" />
									{loggingOut ? '...' : t('Logout')}
								</DropdownMenu.Item>
							</DropdownMenu.Content>
						</DropdownMenu.Root>
					{:else}
						<a
							href="/login"
							class="inline-flex h-9 shrink-0 items-center rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
						>
							{t('Masuk')}
						</a>
					{/if}
				</div>
			</div>
		</header>

		<main class="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-6 p-4 sm:p-6 lg:p-8">
			{#if activeFeatureHub}
				<a
					href={activeFeatureHub.href}
					class="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 shadow-sm transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-800 dark:hover:bg-indigo-950/30 dark:hover:text-indigo-300"
					aria-label={i18n.locale === 'id' ? `Kembali ke ${t(activeFeatureHub.label)}` : `Back to ${t(activeFeatureHub.label)}`}
				>
					<ArrowLeftIcon class="size-4" strokeWidth={1.8} />
					<span>{i18n.locale === 'id' ? `Kembali ke ${t(activeFeatureHub.label)}` : `Back to ${t(activeFeatureHub.label)}`}</span>
				</a>
			{/if}

			{@render children()}
		</main>
	</div>
</div>

<Dialog.Root bind:open={commandOpen}>
	<Dialog.Content class="overflow-hidden p-0 sm:max-w-xl">
		<Dialog.Header class="sr-only">
			<Dialog.Title>{t('Pencarian workspace')}</Dialog.Title>
			<Dialog.Description>{t('Cari navigasi, proyek, produk, dan data workspace.')}</Dialog.Description>
		</Dialog.Header>
		<div class="flex items-center gap-3 border-b border-slate-200 px-4 dark:border-slate-800">
			<SearchIcon class="size-5 shrink-0 text-slate-400" />
			<Input
				bind:value={commandQuery}
				placeholder={t('Cari navigasi, proyek, produk...')}
				class="h-14 border-0 bg-transparent px-0 shadow-none focus-visible:border-0 focus-visible:ring-0"
			/>
		</div>
		<div class="max-h-[420px] overflow-y-auto p-2">
			{#each filteredCommands as command}
				<a
					href={command.href}
					onclick={() => (commandOpen = false)}
					class="flex items-center justify-between gap-4 rounded-lg px-3 py-3 text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-900"
				>
					<span class="min-w-0 truncate font-medium text-slate-800 dark:text-slate-100">{command.label}</span>
					<span class="shrink-0 text-xs text-slate-400">{trGroup(command.group)}</span>
				</a>
			{:else}
				<div class="px-4 py-12 text-center">
					<p class="text-sm font-medium text-slate-700 dark:text-slate-200">{t('Tidak ada hasil ditemukan.')}</p>
					<p class="mt-1 text-xs text-slate-400">{t('Coba gunakan kata kunci lain.')}</p>
				</div>
			{/each}
		</div>
	</Dialog.Content>
</Dialog.Root>

<Sheet.Root bind:open={mobileMenuOpen}>
	<Sheet.Content side="left" class="w-[300px] gap-0 p-0 sm:max-w-[300px]">
		<Sheet.Header class="border-b border-slate-200 px-5 py-5 text-left dark:border-slate-800">
			<Sheet.Title class="flex items-center gap-3">
				<span class="grid size-9 place-items-center rounded-xl bg-indigo-600 text-xs font-bold text-white">ME</span>
				<span>MauEkspor</span>
			</Sheet.Title>
			<Sheet.Description>{t('Navigasi workspace')}</Sheet.Description>
		</Sheet.Header>

		<nav class="flex flex-col gap-1 p-3">
			<a href="/dashboard" onclick={() => (mobileMenuOpen = false)} class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900">
				<HomeIcon class="size-4 text-slate-400" />{t('Dashboard')}
			</a>
			<div class="px-3 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">{t('Modules')}</div>
			{#each moduleHubs as item (item.href)}
				<a href={item.href} onclick={() => (mobileMenuOpen = false)} class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900">
					<FolderIcon class="size-4 text-slate-400" />{t(item.label)}
				</a>
			{/each}
			<div class="mt-2 border-t border-slate-100 pt-2 dark:border-slate-800">
				<a href="/workspace" onclick={() => (mobileMenuOpen = false)} class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900">
					<UsersIcon class="size-4 text-slate-400" />{t('Workspace')}
				</a>
				<a href="/chat" onclick={() => (mobileMenuOpen = false)} class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-violet-50 hover:text-violet-700 dark:text-slate-200 dark:hover:bg-violet-950/40 dark:hover:text-violet-300">
					<BotIcon class="size-4 text-violet-500" />{t('AI Copilot')}
				</a>
				<a href="/settings" onclick={() => (mobileMenuOpen = false)} class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900">
					<SettingsIcon class="size-4 text-slate-400" />{t('Settings')}
				</a>
			</div>
		</nav>
	</Sheet.Content>
</Sheet.Root>
