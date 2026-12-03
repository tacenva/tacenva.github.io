import type { StarlightConfig } from '@astrojs/starlight/types';

export const sidebar: StarlightConfig['sidebar'] = [
  {
    label: 'Tacenva Desktop',
    items: [
      {
        label: 'About',
        link: '/tacenva-desktop/about/',
      },
      {
        label: 'Getting Started',
        link: '/tacenva-desktop/getting-started/',
      },
      {
        label: 'Documentation',
        items: [
          {
            autogenerate: {
              directory: 'tacenva-desktop/docs',
            },
          },
        ],
      },
      {
        label: 'Releases',
        link: '/tacenva-desktop/releases/',
      },
    ],
  },
  {
    label: 'Tacpassd',
    items: [
      {
        label: 'About',
        link: '/tacpassd/about/',
      },
      {
        label: 'Getting Started',
        link: '/tacpassd/getting-started/',
      },
      {
        label: 'Documentation',
        items: [
          {
            autogenerate: {
              directory: 'tacpassd/docs',
            },
          },
        ],
      },
      {
        label: 'Releases',
        link: '/tacpassd/releases/',
      },
    ],
  },
  {
    label: 'Tacpass TUI',
    items: [
      {
        label: 'About',
        link: '/tacpass-tui/about/',
      },
      {
        label: 'Getting Started',
        link: '/tacpass-tui/getting-started/',
      },
      {
        label: 'Documentation',
        items: [
          {
            autogenerate: {
              directory: 'tacpass-tui/docs',
            },
          },
        ],
      },
      {
        label: 'Releases',
        link: '/tacpass-tui/releases/',
      },
    ],
  },
];