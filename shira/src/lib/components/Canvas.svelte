<script lang="ts">
	import { fade } from 'svelte/transition';
	import { onDestroy, onMount } from 'svelte';

	import { getDevice } from '$lib/utils/gpu';
	import { draw, init, checkErrors, type Simulation } from '$lib/index';

	let {
		disableCRTFilter = false,
		fragmentShaderCode = '',
		execute = $bindable()
	} = $props<{
		disableCRTFilter: boolean;
		fragmentShaderCode: string;
		execute: () => void;
	}>();

	let errorMessage = $state('');

	let animationFrameId: number = 0;
	let device: GPUDevice;
	let simulation: Simulation;
	let canvas: HTMLCanvasElement;

	const run = () => {
		draw(canvas, simulation);
		animationFrameId = requestAnimationFrame(run);
	};

	const setup = () => {
		cancelAnimationFrame(animationFrameId);
		simulation = init(device, canvas, fragmentShaderCode);
	};

	const check = async (): Promise<boolean> => {
		errorMessage = await checkErrors(simulation);

		if (errorMessage === '') {
			return true;
		}
		return false;
	};

	execute = async () => {
		setup();
		if (!(await check())) return;
		run();
	};

	onMount(async () => {
		device = await getDevice();
		canvas = document.querySelector('#canvas') as HTMLCanvasElement;
		await execute();
	});

	onDestroy(() => {
		cancelAnimationFrame(animationFrameId);
	});
</script>

<div
	class="grid h-full w-full grid-cols-1 grid-rows-1 overflow-hidden rounded-lg border-2 border-primary"
>
	<canvas id="canvas" class="col-start-1 row-start-1 block h-full w-full opacity-90 brightness-110"
	></canvas>

	{#if !disableCRTFilter}
		<div transition:fade class="crt-overlay pointer-events-none z-20 col-start-1 row-start-1"></div>
		<div transition:fade class="vignette pointer-events-none z-30 col-start-1 row-start-1"></div>
	{/if}
	{#if errorMessage !== ''}
		<div
			transition:fade
			class="pointer-events-none z-40 col-start-1 row-start-1 grid place-content-center text-left whitespace-pre-wrap"
		>
			{errorMessage}
		</div>
	{/if}
</div>

<style>
	/* CRT Scanning Effect */
	.crt-overlay {
		background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%);
		background-size: 100% 4px;
	}

	.vignette {
		background: radial-gradient(circle, transparent 70%, rgba(0, 0, 0, 0.8) 100%);
		box-shadow: inset 0 0 100px rgba(0, 0, 0, 0.9);
	}

	canvas {
		animation: pulse 4s infinite ease-in-out;
	}

	/* Subtle glow animation for the whole screen */
	@keyframes pulse {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0.96;
		}
	}
</style>
