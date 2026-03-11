export async function getDevice() {
	// Check if the device supports WebGPU
	if (!navigator.gpu) {
		throw new Error('WebGPU not supported on this browser.');
	}

	// Request an instance of adapter
	const adapter = await navigator.gpu.requestAdapter();
	if (!adapter) {
		throw new Error('No appropriate GPUAdapter found.');
	}

	// Request a device
	return await adapter.requestDevice();
}

export const canvasFormat = navigator.gpu.getPreferredCanvasFormat();

export function createContext(
	canvas: HTMLCanvasElement,
	device: GPUDevice,
	canvasFormat: GPUTextureFormat
) {
	// Configure the canvas with the GPU device
	canvas.width = window.innerWidth;
	canvas.height = window.innerHeight;

	const context = canvas.getContext('webgpu');
	context?.configure({
		device: device,
		format: canvasFormat
	});

	if (!context) {
		throw new Error('Could not configure canvas context.');
	}

	return context;
}

export function createVertexBuffer(
	device: GPUDevice,
	vertexArray: Float32Array<ArrayBuffer>,
	label: string
) {
	// Create a GPU buffer to store vertex positions in GPU memory
	const vertexBuffer = device.createBuffer({
		label: label,
		size: vertexArray.byteLength,
		usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
	});

	// Copy the contents of the vertex TypedArray into the GPU buffer
	device.queue.writeBuffer(vertexBuffer, /*bufferOffset=*/ 0, vertexArray);

	return vertexBuffer;
}

export function createUniformBuffer(
	device: GPUDevice,
	uniformArray: Float32Array<ArrayBuffer>,
	label: string
) {
	const uniformBuffer = device.createBuffer({
		label: label,
		size: uniformArray.byteLength,
		usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
	});

	// Copy the contents of the vertex TypedArray into the GPU buffer
	device.queue.writeBuffer(uniformBuffer, 0 /*bufferOffset=*/, uniformArray);

	return uniformBuffer;
}

export function createComputeBuffer(
	device: GPUDevice,
	computeArray: Float32Array<ArrayBuffer>,
	label: string
) {
	// Create two storage buffers to hold the cell state.
	const computeBuffer = device.createBuffer({
		label: label,
		size: computeArray.byteLength,
		usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
	});

	// Copy the contents of the vertex TypedArray into the GPU buffer
	device.queue.writeBuffer(computeBuffer, 0 /*bufferOffset=*/, computeArray);

	return computeBuffer;
}
