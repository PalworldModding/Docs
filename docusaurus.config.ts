import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import tabBlocks from "docusaurus-remark-plugin-tab-blocks";

const config: Config = {
  title: 'Palworld Modding Docs',
  tagline: '',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://pwmodding.wiki',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',
  trailingSlash: false,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'PalworldModding', // Usually your GitHub org/user name.
  projectName: 'Docs', // Usually your repo name.

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr', 'ja', 'ru', 'uk', 'de'],
    localeConfigs: {
      de: {
        label: 'German',
      },
      en: {
        label: 'English',
      },
      fr: {
        label: 'Français',
      },
      ja: {
        label: '日本語',
      },
      ru: {
        label: 'Русский',
      },
      uk: {
        label: 'Українська',
      },
    }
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
            'https://github.com/PalworldModding/Docs',
          remarkPlugins: [tabBlocks],
        },
        //! Note: Not needed at all, we don't have a blog and don't plan to have one. If we ever do, we can re-enable this.
        // blog: {
        //   showReadingTime: true,
        //   // Please change this to your repo.
        //   // Remove this to remove the "edit this page" links.
        //   editUrl:
        //     'https://github.com/PalworldModding/Docs',
        //   remarkPlugins: [
        //     [
        //       tabBlocks,
        //       // optional plugin configuration
        //       {
        //         labels: [
        //           ["json", "JSON"],
        //           ["jsx", "JSX"],
        //           ["tsx", "TSX"],
        //         ],
        //       },
        //     ],
        //   ],
        // },
        pages: {
          remarkPlugins: [tabBlocks],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    docs: {
      sidebar: {
        autoCollapseCategories: true,
      },
    },
    // Replace with your project's social card
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 5,
    },
    image: 'img/palworldnew.png',
    navbar: {
      title: 'Palworld Modding Docs',
      logo: {
        alt: 'Palworld Modding Logo',
        src: 'img/palworldnew.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'User Guide',
        },
        {
          type: 'docSidebar',
          sidebarId: 'devSidebar',
          position: 'left',
          label: 'Developer Guide',
        },
        /* TODO: This will have to wait until an automatic API docs generator gets implemented for our docs.
        {
          type: 'docSidebar',
          sidebarId: 'apiSidebar',
          position: 'left',
          label: 'API Reference',
        },
        */
        // {to: '/blog', label: 'Blog', position: 'left'},
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/PalworldModding',
          label: 'GitHub',
          position: 'right',
        },
        {
          type: 'dropdown',
          label: 'Discord',
          position: 'right',
          items: [
            {
              label: 'Modding Community',
              href: 'https://discord.gg/qHTZNcvYsv',
            }
          ]
        }
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'PMK Installation',
              to: 'docs/category/palworld-modding-kit',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Nebulae Discord',
              href: 'https://discord.gg/Nkb2JHu7wc',
            },
            {
              label: 'Palworld Modding Discord',
              href: 'https://discord.gg/qHTZNcvYsv',
            },
            {
              label: 'Palworld Modding Forums',
              href: 'https://palworldforums.net/'
            }
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/PalworldModding',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Palworld Modding. Built with Docusaurus. Not Affiliated with Pocket Pair, Inc.`,
    },
    prism: {
      theme: prismThemes.vsLight,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['lua']
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
