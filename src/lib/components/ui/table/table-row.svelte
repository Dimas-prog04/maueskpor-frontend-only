<script lang="ts">
	import { cn, type WithElementRef } from "$lib/utils.js";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLTableRowElement>> = $props();
</script>

<tr bind:this={ref} data-slot="table-row" class={cn("border-b border-slate-100 transition-colors hover:bg-slate-50/80 data-[state=selected]:bg-indigo-50/60 dark:border-slate-800 dark:hover:bg-slate-900/70", className)} {...restProps}>
	{@render children?.()}
</tr>
