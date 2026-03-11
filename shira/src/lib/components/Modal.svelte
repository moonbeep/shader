<script lang="ts">
	import Button from '$lib/components/Button.svelte';

	import { PresetShaders } from '$lib/utils/presetShaders';

	let {
		isOpen = $bindable(),
		selectedPresetShader = $bindable(),
		onClose = $bindable()
	} = $props<{
		isOpen: boolean;
		selectedPresetShader: string;
		onClose?: () => void;
	}>();

	onClose = (event: MouseEvent) => {
		if (event.target === event.currentTarget) {
			isOpen = !isOpen;
		}
	};
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && onClose()} />

{#if isOpen}
	<button
		aria-label="Close Modal"
		class="fixed inset-0 z-100 grid place-items-center bg-backdrop/80 p-4 backdrop-blur-sm"
		onclick={onClose}
	>
		<div
			class="grid h-[80vh] w-[80vw] grid-rows-[1fr_auto] overflow-auto border-2 border-primary bg-backdrop"
		>
			<div class="p-6 font-mono text-content">
				<div class="relative z-10">
					<h3 class="mb-4 border-b-2 border-primary-dark pb-2 text-xl uppercase">
						Welcome to WGSL Shader Lab
					</h3>
					<div class="grid grid-cols-[auto_1fr] gap-6">
						<ul class="grid grid-flow-row gap-2 overflow-auto">
							{#each Object.keys(PresetShaders) as name (name)}
								<Button
									label={name}
									onclick={() => {
										selectedPresetShader = name;
										isOpen = !isOpen;
									}}>[ {name} ]</Button
								>
							{/each}
						</ul>
						<p class="mb-4 text-left text-sm leading-relaxed">
							The textbox on the left allows you to run WGSL shader code within a fragment shader.
							The shader expects you to return a vec4f with RGBA values.
							<br /><br />
							You have access to two variables within the fragment shader: <br />- `var uv: vec2f`,
							is an interpolated value in clip-space, ranging from -1 to 1 <br />- `var time: f32`,
							is the frame counter
							<br /><br />
							&lt;- On the left, you have some example shaders you can load to get started. Click on one
							and hit [ EXECUTE ] to see them run.
							<br /><a
								href="https://www.w3.org/TR/WGSL/"
								target="_blank"
								rel="noopener noreferrer"
								class="text-subtext hover:underline">WebGPU Shading Language Reference</a
							>
							<br /><br />
							Have fun!
						</p>
					</div>
				</div>
			</div>

			<div class="p-4">
				<Button label="Close Modal" onclick={onClose}>[ Close ]</Button>
			</div>
		</div>
	</button>
{/if}
