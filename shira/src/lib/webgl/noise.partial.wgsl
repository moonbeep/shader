let p = uv * 10.0;
let x = dot(p + time, vec2f(12.9898, 78.233));
let n = fract(sin(x) * 43758.5453);
return vec4f(n, n * 0.7, n * 0.3, 1.0);
