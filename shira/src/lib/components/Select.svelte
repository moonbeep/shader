<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		label = 'select',
		value = $bindable(),
		disabled = false,
		children
	} = $props<{
		label?: string;
		value?: string;
		disabled?: boolean;
		children: Snippet;
	}>();
</script>

<select
	aria-label={label}
	name={label}
	bind:value
	{disabled}
	class="appearance-none rounded-sm border-2 border-primary bg-primary-dark p-2 text-center text-xs font-bold text-content uppercase outline-none hover:bg-primary hover:text-backdrop focus:border-primary"
>
	{@render children()}
</select>
