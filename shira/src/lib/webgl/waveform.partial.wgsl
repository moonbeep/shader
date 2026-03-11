let wave = sin(uv.x * 5.0 + time * 0.1) * 0.5;
let line = 0.01 / abs(uv.y - wave);
return vec4f(0.0, line, 0.0, 1.0);
