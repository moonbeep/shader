<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import TextArea from '$lib/components/TextArea.svelte';
	import Canvas from '$lib/components/Canvas.svelte';
	import Modal from '$lib/components/Modal.svelte';

	import { BANNER } from '$lib/constants';
	import { PresetShaders } from '$lib/utils/presetShaders';

	let disableCRTFilter = $state(false);
	let selectedPresetShader = $state('Color Wave');
	let fragmentShaderCode = $derived(PresetShaders[selectedPresetShader]);
	let execute = $state(() => {});
	let isInfoModalOpen = $state(false);

	console.log(BANNER + '\nVersion:', __APP_VERSION__, '\nRelease date:', __BUILD_TIME__);
</script>

<main
	class="grid h-screen w-full grid-cols-1 overflow-auto bg-backdrop font-mono text-content md:grid-cols-3"
>
	<aside
		class="grid h-[50vh] grid-rows-[auto_1fr_auto] gap-4 overflow-hidden p-4 md:order-1 md:h-full"
	>
		<div class="grid grid-cols-[auto_1fr] gap-2">
			<Button label="Info" onclick={() => (isInfoModalOpen = !isInfoModalOpen)}>[ ? INFO ]</Button>
			<Button
				onclick={() => {
					disableCRTFilter = !disableCRTFilter;
				}}
				label="Toggle CRT Filter"
			>
				[ {disableCRTFilter ? 'ENABLE' : 'DISABLE'} CRT FILTER ]
			</Button>
		</div>

		<TextArea
			label="Fragment Shader Code"
			name="fragmentShaderCode"
			bind:value={fragmentShaderCode}
		/>

		<Button label="Execute Shader" onclick={execute}>[ EXECUTE ]</Button>
	</aside>

	<section class="relative px-4 pb-4 md:order-2 md:col-span-2 md:h-full md:p-4">
		<Canvas {disableCRTFilter} {fragmentShaderCode} bind:execute />
	</section>
</main>

<Modal bind:isOpen={isInfoModalOpen} bind:selectedPresetShader />
