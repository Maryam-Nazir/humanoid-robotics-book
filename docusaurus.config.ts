import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'Bridging Digital Brains and Physical Bodies',
  favicon: 'img/favicon1.jpeg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/
   baseUrl: '/',


  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'Maryam-Nazir', // Usually your GitHub org/user name.
  projectName: 'Humanoid-Robotics-Book', // Usually your repo name.
  deploymentBranch: 'gh-pages',


  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',
 
  // onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          
    
          editUrl:
           'https://github.com/your-github-username/physical-ai-book/tree/main/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Physical AI & Humanoid Robotics Book',
      logo: {
        alt: 'Robotics Logo',
        src: 'img/favicon1.jpeg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'robotic',
          position: 'left',
          label: 'Start Reading 📖',
        },
       // {to: '/blog', label: 'TextBook', position: 'left'},
        {
          href: 'https://github.com/Maryam-Nazir',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Course Modules',
          items: [
            {
              label: 'ROS 2 Basics',
              to:  '/docs/robotic/ros2-basics',
            },
          ],
        },
        {
          title: 'Tools & Tech',
          items: [
            {
              label: 'NVIDIA Isaac Sim',
              href: 'https://developer.nvidia.com/isaac-sim',
            },
            {
              label: 'ROS 2 Documentation',
              href: 'https://docs.ros.org/en/humble/',
            },
            {
              label: 'OpenAI Whisper',
              href: 'https://github.com/openai/whisper',
            },
          ],
        },
        {
          title: 'Connect with me',
          items: [
            {
              label: 'Linkedin',
              href: 'https://www.linkedin.com/in/maryam-nazir-5415b22b6 ',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/Maryam-Nazir',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} 'Physical AI & Humanoid Robotics Textbook by Maryam Nazir .`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
