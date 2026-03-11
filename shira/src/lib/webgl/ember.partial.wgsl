var p = uv * 2.0;
var noise = 0.0;
var amp = 0.5;
for (var i = 0; i < 4; i++) {
    noise += (sin(p.x + time * 0.05) * cos(p.y + time * 0.03)) * amp;
    p *= 2.0;
    amp *= 0.5;
}
let fire = vec3f(1.0, 0.3, 0.1) * (noise + 0.5);
return vec4f(fire / length(uv), 1.0);
