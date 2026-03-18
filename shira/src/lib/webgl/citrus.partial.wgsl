// Credit: Frogge :)
var p = uv * 1.6;
var color = vec3f(0.0);
let t = time * 0.04;

for (var i: i32 = 0; i < 9; i = i + 2) {
   p = abs(p) / dot(p, p) - 0.6;
   p = vec2f(p.x * cos(t) - p.y * sin(t), p.x * sin(t) + p.y * cos(t));
   color += 0.05 / abs(length(p) - 1) * vec3f(f32(i) * 8, 0.9, 0.6);
}
return vec4f(color, 1.0);
