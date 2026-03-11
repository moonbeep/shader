let d = length(uv);
let angle = atan2(uv.y, uv.x);
let strength = 1.0 / (d + 0.1);
let warped_uv = vec2f(cos(angle + strength + time * 0.02), sin(angle + strength + time * 0.02));

let grid = sin(warped_uv * 10.0) * 0.5 + 0.5;
let mask = smoothstep(0.2, 0.21, d); // The "Event Horizon"
return vec4f(grid.x * grid.y * mask, 0.1, grid.x * mask, 1.0);
