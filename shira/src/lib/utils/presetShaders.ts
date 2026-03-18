// @ts-expect-error: Importing WGSL file
import colorWaveShader from '$lib/webgl/colorWave.partial.wgsl';
// @ts-expect-error: Importing WGSL file
import fractalShader from '$lib/webgl/fractal.partial.wgsl';
// @ts-expect-error: Importing WGSL file
import citrusShader from '$lib/webgl/citrus.partial.wgsl';
// @ts-expect-error: Importing WGSL file
import emberShader from '$lib/webgl/ember.partial.wgsl';
// @ts-expect-error: Importing WGSL file
import blackholeShader from '$lib/webgl/blackhole.partial.wgsl';
// @ts-expect-error: Importing WGSL file
import waveformShader from '$lib/webgl/waveform.partial.wgsl';
// @ts-expect-error: Importing WGSL file
import gridShader from '$lib/webgl/grid.partial.wgsl';
// @ts-expect-error: Importing WGSL file
import noiseShader from '$lib/webgl/noise.partial.wgsl';

export const PresetShaders: Record<string, string> = {
	'Color Wave': colorWaveShader,
	Fractal: fractalShader,
	Citrus: citrusShader,
	Ember: emberShader,
	'Black Hole': blackholeShader,
	Waveform: waveformShader,
	Grid: gridShader,
	Noise: noiseShader
};
