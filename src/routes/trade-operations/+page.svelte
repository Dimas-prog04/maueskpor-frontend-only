<script lang="ts">
	import FeatureHub from '$lib/components/FeatureHub.svelte';
	import { featureHubs } from '$lib/data/feature-hubs';

	const hub = featureHubs['trade-operations'];
</script>

<FeatureHub {hub} />
