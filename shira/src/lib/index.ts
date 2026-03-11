import {
	canvasFormat,
	createContext,
	createVertexBuffer,
	createUniformBuffer
} from '$lib/utils/gpu';
// @ts-expect-error: Importing WGSL file
import canvasShader from '$lib/webgl/canvas.wgsl';
import { VERTICES } from '$lib/constants';
import { getErrorMarker } from '$lib/utils/code';

let frame: number = 0;

export type Simulation = {
	device: GPUDevice;
	context: GPUCanvasContext;
	vertexBuffer: GPUBuffer;
	windowBuffer: GPUBuffer;
	bindGroup: GPUBindGroup;
	shaderCode: string;
	canvasShaderModule: GPUShaderModule;
	renderPipeline: GPURenderPipeline;
};

export async function checkErrors(simulation: Simulation): Promise<string> {
	const info = await simulation.canvasShaderModule.getCompilationInfo();
	// Filter for actual errors (not just warnings)
	const errors = info.messages.filter((m) => m.type === 'error');

	if (errors.length == 0) {
		return '';
	}

	console.log(info.messages);

	const firstError = errors[0];
	return (
		`Line ${firstError.lineNum - 35}:${firstError.linePos} - ${firstError.message}\n\n` +
		getErrorMarker(simulation.shaderCode, firstError.lineNum, firstError.linePos, 3)
	);
}

function getWindowParams(canvas: HTMLCanvasElement): Float32Array<ArrayBuffer> {
	const rect: DOMRect = canvas.getBoundingClientRect();
	const width = rect.width;
	const height = rect.height;
	if (width > height) {
		// Add an extra 0.0 at the end to make the array align with 16 bytes
		return new Float32Array([width, height, width / height, 1.0, frame, 0.0]);
	}
	return new Float32Array([width, height, 1.0, height / width, frame, 0.0]);
}

export function draw(canvas: HTMLCanvasElement, simulation: Simulation) {
	const encoder = simulation.device.createCommandEncoder();

	frame++; // Increment the step count

	// Start a render pass
	const pass = encoder.beginRenderPass({
		colorAttachments: [
			{
				view: simulation.context.getCurrentTexture().createView(),
				loadOp: 'clear',
				clearValue: [0, 0, 0, 1.0],
				storeOp: 'store'
			}
		]
	});

	// Draw the grid.
	simulation.device.queue.writeBuffer(
		simulation.windowBuffer,
		0 /*bufferOffset=*/,
		getWindowParams(canvas)
	);
	pass.setPipeline(simulation.renderPipeline);
	pass.setBindGroup(0, simulation.bindGroup); // 0 here corresponds to @group(0)
	pass.setVertexBuffer(0, simulation.vertexBuffer); // 0 here is the index of renderPipeline.vertex.buffers' first element
	pass.draw(VERTICES.length / 2); // 6 vertices for the first argument. The second argument defines the number of instances

	// End the render pass and submit the command buffer
	pass.end();
	// Finish the command buffer and immediately submit it.
	simulation.device.queue.submit([encoder.finish()]);
}

export function init(device: GPUDevice, canvas: HTMLCanvasElement, fragmentShaderCode: string) {
	const context = createContext(canvas, device, canvasFormat);

	// Create a GPU buffer to store vertex positions in GPU memory
	const vertexBuffer = createVertexBuffer(device, VERTICES, 'Canvas vertices');

	// Define the vertex layout which will be the input for the vertex shader
	const vertexBufferLayout: GPUVertexBufferLayout = {
		arrayStride: 8, // This is the size of a vertex in bytes. 2 * 32 bit floats = 8 bytes
		attributes: [
			// Attribute include: vertex data, normals, UV, etc
			{
				format: 'float32x2',
				offset: 0, // Offset for this particular attribute
				shaderLocation: 15 // Position, see vertex shader. This can be a number from 0 to 15
			}
		]
	};

	// Create a uniform buffer that describes the grid
	const windowArray = getWindowParams(canvas);
	const windowBuffer = createUniformBuffer(device, windowArray, 'Window Uniforms');

	// Create the bind group layout and pipeline layout.
	const bindGroupLayout = device.createBindGroupLayout({
		label: 'Canvas Bind Group Layout',
		entries: [
			{
				binding: 0,
				visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT | GPUShaderStage.COMPUTE,
				buffer: {} // Grid uniform buffer
			}
		]
	});

	// Create a bindGroup
	const bindGroup = device.createBindGroup({
		label: 'Canvas renderer bind group',
		layout: bindGroupLayout,
		entries: [
			{
				binding: 0, // Corresponds to @binding(0)
				resource: { buffer: windowBuffer }
			}
		]
	});

	// Create a pipeline layout with the bindGroup layout defined above with device.createBindGroupLayout()
	const pipelineLayout = device.createPipelineLayout({
		label: 'Canvas Pipeline Layout',
		bindGroupLayouts: [bindGroupLayout]
	});

	// Define the vertex and fragment shader code
	const shaderCode: string = canvasShader.replace('{SHADER_CODE}', fragmentShaderCode);
	const canvasShaderModule = device.createShaderModule({
		label: 'Canvas shader',
		code: shaderCode
	});

	// Create a render pipeline for the shader
	const renderPipeline = device.createRenderPipeline({
		label: 'Canvas pipeline',
		layout: pipelineLayout,
		vertex: {
			module: canvasShaderModule,
			entryPoint: 'vertexMain',
			buffers: [vertexBufferLayout]
		},
		fragment: {
			module: canvasShaderModule,
			entryPoint: 'fragmentMain',
			targets: [
				{
					format: canvasFormat
				}
			]
		}
	});

	const simulation: Simulation = {
		device: device,
		context: context,
		vertexBuffer: vertexBuffer,
		windowBuffer: windowBuffer,
		bindGroup: bindGroup,
		shaderCode: shaderCode,
		canvasShaderModule: canvasShaderModule,
		renderPipeline: renderPipeline
	};

	return simulation;
}
