// ABOUTME: Fixture chapter for catalog tests: adds the plate and the bracket and installs the bracket.
// ABOUTME: Loaded first, so the second fixture chapter can use its parts as parents.

module.exports = {
  chapter: 'Frame',
  steps: ({pick, add, move, assemblies}) => {
    add('plate', 'Plate', pick(/plate/, 1), 'primary');
    add('bracket', 'Bracket', pick(/bracket/, 1), 'accent', {parent: 'plate'});
    assemblies.frame = ['plate'];
    return [
      {id: 'frame-bracket', section: 'Frame', title: 'Fit the bracket', pages: [10], bench: ['plate'], movers: move('bracket', [0, 0, 50]), text: ['Fit the bracket.']}
    ];
  }
};
