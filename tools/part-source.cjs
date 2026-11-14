// ABOUTME: Works out the CAD name the parts panel shows for a part, from the product-tree paths
// ABOUTME: of the solids the part is made of.

// The CAD numbers the copies of a component ("plate:1", "nut (1):2") and exports a body
// without a name of its own as a reference such as "=>[0:1:1:21]".
const tidy = name => name.replace(/:\d+$/, '').replace(/\s*\(\d+\)$/, '');
const componentName = path => tidy(path.findLast(name => !name.startsWith('=>')));

module.exports = function partSource(paths) {
  const names = [...new Set(paths.map(componentName))];
  // The assemblies every solid of the part sits in, outermost first.
  let shared = 0;
  while (paths.every(p => p.length > shared + 1 && p[shared] === paths[0][shared])) shared++;
  if (names.length <= 3 || !shared) return names.join(', ');
  return `${tidy(paths[0][shared - 1])} (${paths.length} solids)`;
};
