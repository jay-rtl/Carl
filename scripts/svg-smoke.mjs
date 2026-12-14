import { optimize } from 'svgo';
import assert from 'node:assert/strict';
const result = optimize(
  '<svg xmlns="http://www.w3.org/2000/svg"><style>.mark{fill:red}</style><path class="mark" d="M0 0h10v10H0z"/></svg>',
);
assert.match(result.data, /fill[=:]"?red/);
assert.match(result.data, /<path/);
console.log('PASS: SVGO style parsing and optimization with patched css-what');
