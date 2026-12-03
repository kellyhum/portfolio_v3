
const SHELL = new Set(['sh', 'bash', 'shell', 'console', 'zsh', 'shellsession']);

export function codeFrame() {
  return {
    name: 'code-frame',
    root(root) {
      const pre = root.children.find((n) => n.type === 'element' && n.tagName === 'pre');
      if (!pre) return;

      const lang = this.options.lang ?? 'text';
      const raw = this.options.meta?.__raw ?? '';
      const title = raw.match(/title="([^"]+)"/)?.[1];
      const label = title ?? (SHELL.has(lang) ? 'shell' : lang);

      const figure = {
        type: 'element',
        tagName: 'figure',
        properties: {
          className: ['code'],
          'data-lang': lang,
          'data-shell': SHELL.has(lang) ? 'true' : undefined,
        },
        children: [
          {
            type: 'element',
            tagName: 'figcaption',
            properties: {},
            children: [
              { type: 'element', tagName: 'span', properties: {}, children: [{ type: 'text', value: label }] },
              {
                type: 'element',
                tagName: 'button',
                properties: { type: 'button', className: ['copy'], 'aria-label': 'Copy code' },
                children: [{ type: 'text', value: 'copy' }],
              },
            ],
          },
          pre,
        ],
      };

      root.children = root.children.map((n) => (n === pre ? figure : n));
    },
  };
}
