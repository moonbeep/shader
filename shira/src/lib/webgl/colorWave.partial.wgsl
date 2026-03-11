let r = sin(uv.x + time * 0.05);
let g = sin(uv.y + time * 0.05 + 2.0);
let b = sin(uv.x + uv.y + time * 0.05 + 4.0);
return vec4f(r, g, b, 1.0) * 0.5 + 0.5;
