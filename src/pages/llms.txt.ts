/** The site in a few plain lines, for AI tools that somebody asks about it (llmstxt.org). Made from the same content as the pages. */
import type { APIRoute } from 'astro';
import { ids, me, pageOf, projects } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const lines = ids.map((id) => {
    const { name, about, code, live } = projects[id];
    const more = [live && `${live.label}: ${live.href}`, code && `Code: ${code}`].filter(Boolean).join('. ');
    return `- [${name}](${new URL(pageOf(id), site)}): ${about}${more && ` ${more}`}`;
  });
  return new Response(`# ${me.name}

> ${me.says}

The ideas and the direction are his. Claude Code is his development tool, and it wrote most of the code and the tests. Every project page ends with a list of what is not proven yet. The numbers are as of ${me.asOf}.

## Projects

${lines.join('\n')}

## Contact

- [GitHub](${me.github})
- Email: ${me.email}
`);
};
