<script lang="ts">
	let {
		label = 'textArea',
		name = 'textArea',
		value = $bindable(),
		disabled = false
	} = $props<{
		label?: string;
		name?: string;
		value?: string;
		disabled?: boolean;
	}>();

	let textareaRef: HTMLTextAreaElement | undefined = $state();
	let lineNumbersRef: HTMLDivElement | undefined = $state();

	// --- Event Handlers ---
	function handleScroll() {
		if (lineNumbersRef && textareaRef) lineNumbersRef.scrollTop = textareaRef.scrollTop;
	}
</script>

<div class="grid grid-cols-[2.5rem_1fr] overflow-auto">
	<div
		bind:this={lineNumbersRef}
		class="overflow-hidden rounded-l-md border-r-2 border-primary bg-primary-dark p-2 text-right text-subtext tabular-nums select-none"
	>
		{#each value.split('\n') as _, i (i)}
			<div class="leading-6">
				{i + 1}
			</div>
		{/each}
	</div>
	<textarea
		bind:this={textareaRef}
		aria-label={label}
		{name}
		bind:value
		{disabled}
		class="scrollbar-terminal caret-block h-full w-full resize-none overflow-x-auto overflow-y-auto bg-backdrop p-2 font-mono text-sm leading-6 whitespace-nowrap text-content outline-none"
		placeholder="ENTER CODE HERE"
		spellcheck="false"
		maxlength="9999"
		onscroll={handleScroll}
	></textarea>
</div>

<style>
	/* Terminal Scrollbars */
	.scrollbar-terminal::-webkit-scrollbar {
		width: 10px;
		height: 10px;
	}
	.scrollbar-terminal::-webkit-scrollbar-track {
		background: #000;
		border: 1px solid var(--color-primary-dark);
		border-radius: var(--radius-sm);
	}
	.scrollbar-terminal::-webkit-scrollbar-thumb {
		background: var(--color-primary);
		border: 2px solid #000;
		border-radius: var(--radius-sm);
	}

	.caret-block {
		caret-shape: block;
	}
</style>
