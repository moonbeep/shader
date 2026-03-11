struct VertexInput {
    // @location(15) here indicates that we're referring to shader attribute.shaderLocation 15 defined in vertexBufferLayout
    @location(15) pos: vec2f,
    @builtin(instance_index) instance: u32,
};

struct VertexOutput {
    @builtin(position) screen: vec4f,
    @location(0) uv: vec2f,
};

struct Window {
    dimensions: vec2f,
    scale: vec2f,
    frame: f32,
}

// @group(0) refers to the binding group index in the pass.setBindGroup call
// @binding(0) refers to the binding id of the entry in the bindGroup
@group(0) @binding(0) var<uniform> window: Window;

@vertex
fn vertexMain(input: VertexInput) -> VertexOutput {
    var output: VertexOutput;
    output.screen = vec4f(input.pos, 0.0, 1.0);
    output.uv = input.pos;
    return output;
}

// @location(0) here indicates the color attachment this color needs to be written to within the beginRenderPass call
@fragment
fn fragmentMain(input: VertexOutput) -> @location(0) vec4f {
    var uv = input.uv * window.scale;
    var time = window.frame / 1;

    {SHADER_CODE}
}
