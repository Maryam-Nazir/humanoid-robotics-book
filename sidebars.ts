 // @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  robotic: [
    {
      type: 'category',
      label: 'Robotic',
      items: [
        // Root intro (docs/intro.md)
        'intro',

        // Robotic course docs
        'robotic/course-overview',
        'robotic/00-intro-physical-ai',
        'robotic/ros2-basics',
        'robotic/simulation',
        'robotic/isaac-brain',
        'robotic/humanoid-dev',
        'robotic/vla-voice',
        'robotic/capstone',
        'robotic/isaac-ros',
      ],
    },
  ],
};

module.exports = sidebars;




