<script lang="ts">
	import FeatureHub from '$lib/components/FeatureHub.svelte';
	import { featureHubs } from '$lib/data/feature-hubs';

	const hub = featureHubs['fulfillment'];
</script>

<FeatureHub {hub} />
