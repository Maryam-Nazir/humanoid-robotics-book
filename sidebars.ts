// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  // Define a sidebar group for your 'robotic' folder
  robotic: [
    {
      type: 'category',
      label: 'Robotic', // The title that appears at the top of the sidebar
      items: [
        // Use the CUSTOM ID defined in 00-overview.md
        'course-overview', 
        // Use the full PATH/ID (folder/filename-no-extension) for the rest
        'robotic/01-intro-physical-ai',
        'robotic/02-ros2-basics',
        'robotic/03-simulation',
        'robotic/04-isaac-brain',
        'robotic/05-humanoid-dev',
        'robotic/06-vla-voice',
        'robotic/07-capstone',
        'robotic/08-isaac-ros', 
        'robotic/intro',
      ],
    },
  ],
};

module.exports = sidebars;







