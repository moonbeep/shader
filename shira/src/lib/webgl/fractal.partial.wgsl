var p = uv * 1.5;
var color = vec3f(0.0);
let t = time * 0.02;

for (var i: i32 = 0; i < 5; i = i + 1) {
   p = abs(p) / dot(p, p) - 0.5; // The "Inversion" step
   p = vec2f(p.x * cos(t) - p.y * sin(t), p.x * sin(t) + p.y * cos(t)); // Rotation
   color += 0.05 / abs(length(p) - 0.2) * vec3f(f32(i) * 0.2, 0.5, 1.0);
}
return vec4f(color, 1.0);
