import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

const tools = [
  {
    prefix: '/tacpassd/',
    title: 'Tacpassd',
  },
  {
    prefix: '/tacenva-daemon/',
    title: 'Daemon',
  },
  {
    prefix: '/tacenva-desktop/',
    title: 'Tacenva Desktop',
  },
  {
    prefix: '/tacpass-tui/',
    title: 'Tacpass TUI',
  },
];

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;

  const tool = tools.find(({ prefix }) =>
    context.url.pathname.startsWith(prefix)
  );

  if (!tool) return;

  const titleTag = route.head.find((item) => item.tag === 'title');

  if (titleTag) {
    titleTag.content = `${route.entry.data.title} | ${tool.title} | ${route.siteTitle}`;
  }
});