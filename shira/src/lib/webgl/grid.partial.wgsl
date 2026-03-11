let grid = sin(uv * 10.0 + time * 0.05);
let line = 0.05 / (abs(grid.x) * abs(grid.y));
return vec4f(line * 0.1, line * 0.8, line, 1.0);
