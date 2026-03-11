<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.png';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Shira</title>
	<meta name="description" content="Shader lab for WebGPU." />
</svelte:head>
{@render children()}
