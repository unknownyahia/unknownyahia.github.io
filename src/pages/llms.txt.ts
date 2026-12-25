/** The site in a few plain lines, for AI tools that somebody asks about it (llmstxt.org). Made from the same content as the pages. */
import type { APIRoute } from 'astro';
import { onRecord, principles } from '../data/principles';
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

## How he works

He holds everything he builds to nine principles:

${principles.map(({ title }) => `- ${title}`).join('\n')}

Five of the projects keep a log of their mistakes and decisions: ${onRecord.mistakes} mistakes and ${onRecord.decisions} decisions so far.

## Contact

- [GitHub](${me.github})
- Email: ${me.email}
`);
};
