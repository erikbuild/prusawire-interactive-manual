// ABOUTME: Chapter 18, Next Steps (manual p. 161): the finished printer, with what to do after the
// ABOUTME: build and where to get help. One step, the last of the manual.

module.exports = {
  chapter: 'Next Steps',
  steps: () => [
    {
      id: 'next-steps', section: 'Next Steps', title: 'What next?', pages: [161],
      finale: true, view: {az: -55, el: 20}, movers: [],
      text: [
        'Congratulations on your assembled Prusawire!',
        'Install Klipper and get the configurations installed.',
        'Test run your printer and start pushing plastic.',
        'Get a serial number assigned.'
      ],
      notes: [
        {kind: 'tip', title: 'Klipper', text: 'Install Klipper and get the configurations installed:', link: 'https://prusawire.positron3d.com/software/index.html'},
        {kind: 'tip', title: 'Serial number', text: 'Get a serial number assigned. (You must post on the Positron3D Discord!)', link: 'https://prusawire.positron3d.com/faq.html#how-can-i-get-a-serial--for-my-finished-build'},
        {kind: 'tip', title: 'Tuning and calibration', text: 'You may also want to dig into tuning and calibration:', link: 'https://prusawire.positron3d.com/tuning-calibration/'},
        {kind: 'tip', title: 'Micron', text: 'Have you considered building a Micron?'},
        {kind: 'tip', title: 'Behind the scenes', text: 'Prusawire Development: Behind The Scenes.', link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'},
        {kind: 'tip', title: 'How to get help', text: 'The Positron3D Discord:', link: 'https://discord.com/invite/positron'}
      ]
    }
  ]
};
