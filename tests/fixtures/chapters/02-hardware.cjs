// ABOUTME: Fixture chapter for catalog tests: one part per screw, each parented to the part that holds it.
// ABOUTME: Depends on the parts of the first fixture chapter.

module.exports = {
  chapter: 'Hardware',
  steps: ({pick, each, hostOf, part, auto, assemblies}) => {
    const hosts = ['plate', 'bracket'].map(id => [id, part(id).inst[0]]);
    const screws = each('screw', 'M3x10 SHCS', pick(/M3x10 SHCS/, 2), 'bolt', i => ({parent: hostOf(i, hosts)}));
    return [
      {id: 'hardware-screws', section: 'Hardware', title: 'Fit the screws', pages: [11, 12], focus: assemblies.frame, movers: auto(screws), text: ['Fit both screws.']}
    ];
  }
};
