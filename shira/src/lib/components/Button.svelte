<script lang="ts">
	import type { Snippet } from 'svelte';

	const {
		label = 'button',
		onclick = undefined,
		disabled = false,
		children
	} = $props<{
		label?: string;
		onclick?: () => void;
		disabled?: boolean;
		children: Snippet;
	}>();
</script>

<button
	aria-label={label}
	{onclick}
	{disabled}
	class="rounded-sm border-2 border-primary bg-primary-dark p-2 font-mono text-xs font-bold text-content uppercase transition-all hover:bg-primary hover:text-backdrop active:translate-y-1"
>
	{@render children()}
</button>
