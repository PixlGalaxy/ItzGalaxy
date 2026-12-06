import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, GitPullRequest, Heart, Mail, MessageSquare, Server, Star } from 'lucide-react';
import LynxNav from '../components/LynxNav';
import LynxFooter from '../components/LynxFooter';
import { LYNX_CONTACT, LYNX_DISCORD, LYNX_INVITE, LYNX_ISSUES, LYNX_SOURCE } from '../lynxSite';

const faqs = [
  {
    q: 'Lynx will not join my voice channel',
    a: 'It needs View Channel, Connect and Speak in that channel. If the channel has a user limit and it is full, Discord will not let the bot in either. Check the channel permissions for the Lynx role first.',
  },
  {
    q: 'The panel does not open',
    a: 'The panel is a Discord Activity: it only opens from inside Discord, from the voice channel you are in — either with /panel or from the activities button. It is not a page you can visit in a browser.',
  },
  {
    q: 'Lynx says every bot is busy',
    a: 'Each bot holds one voice channel at a time. If the main bot is already playing somewhere else in the server, add one of the node bots and Lynx will use whichever is free.',
  },
  {
    q: 'Only some people should control the music',
    a: 'Turn on DJ mode in the panel settings and name the DJ roles. With it on, everyone can still add songs, but skipping, stopping and reordering are limited to DJs and managers.',
  },
  {
    q: 'A song will not play',
    a: 'The source may be region locked, age restricted or removed. Try another link or a plain search. If a whole platform stops working for everyone, it is usually an upstream change — open an issue and it will get fixed.',
  },
  {
    q: 'I want my data gone',
    a: 'Open the panel, go to your account and use "Delete my data". It wipes your history, votes, taste and saved playlists straight away. The Privacy Policy explains exactly what that covers.',
  },
];

const channels = [
  {
    Icon: MessageSquare,
    title: 'Ask in Discord',
    desc: 'The Lynx server is the quickest way to get an answer, from us or from someone who ran into the same thing.',
    href: LYNX_DISCORD,
    external: true,
    primary: true,
  },
  {
    Icon: GitPullRequest,
    title: 'Report a bug',
    desc: 'Open an issue on GitHub. Say what you did and what happened; it is the fastest way to get something fixed.',
    href: LYNX_ISSUES,
    external: true,
    primary: false,
  },
  {
    Icon: Mail,
    title: 'Write to us',
    desc: `${LYNX_CONTACT} — for anything about your data, or if GitHub is not for you.`,
    href: `mailto:${LYNX_CONTACT}`,
    external: false,
    primary: false,
  },
  {
    Icon: Server,
    title: 'Is it down?',
    desc: 'Check the ItzGalaxy status page. Planned downtime also shows as a banner inside the panel beforehand.',
    href: 'https://onlinestatus.itzgalaxy.com',
    external: true,
    primary: false,
  },
];

const LynxSupport: React.FC = () => {
  return (
    <div className="lynx-site flex min-h-screen flex-col">
      <title>Support · Lynx</title>
      <meta
        name="description"
        content="Help with the Lynx Discord music bot: common problems, where to report a bug and how to get in touch."
      />
      <LynxNav />

      <section className="lynx-hero-glow border-b border-line px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-accent-400 uppercase">Support</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-fg">Something not working?</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            The usual problems and their fixes, and where to go when the answer is not here.
          </p>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className="border-b border-line px-5 py-14">
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((f) => (
            <article key={f.q} className="rounded-2xl border border-line bg-surface p-6">
              <h2 className="text-base font-semibold text-fg">{f.q}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{f.a}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── Where to go ──────────────────────────────────────────────── */}
      <section className="border-b border-line px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map(({ Icon, title, desc, href, external, primary }) => (
              <a
                key={title}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className={`group rounded-2xl border bg-surface p-6 transition-colors hover:bg-surface-2 ${
                  primary ? 'border-accent-500/35' : 'border-line'
                }`}
              >
                <div className="inline-flex size-10 items-center justify-center rounded-xl bg-accent-500/12 text-accent-400">
                  <Icon size={19} strokeWidth={1.8} />
                </div>
                <h2 className="mt-4 flex items-center gap-1.5 text-base font-semibold text-fg">
                  {title}
                  <ArrowUpRight size={14} className="text-muted transition-colors group-hover:text-accent-400" />
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── A note from Pixl ─────────────────────────────────────────── */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-accent-400 uppercase">
            <Heart size={13} className="fill-current" /> A note from Pixl
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-fg">Thanks for using Lynx</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Lynx is free and its source code is public. If it makes your listening sessions a little
            better, a star on GitHub genuinely helps the project grow. Ideas, bug reports and pull
            requests are always welcome too.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={LYNX_SOURCE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-surface px-5 text-sm font-medium text-fg transition-colors hover:bg-surface-2"
            >
              <Star size={15} /> Star on GitHub
            </a>
            <a
              href={LYNX_INVITE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-lg bg-accent-500 px-6 text-sm font-semibold text-white shadow-sm shadow-accent-500/25 transition-colors hover:bg-accent-600"
            >
              Add Lynx to Discord
            </a>
          </div>
          <p className="mt-10 text-xs text-muted">
            Looking for the rules?{' '}
            <Link to="/terms" className="transition-colors hover:text-accent-400">
              Terms of Service
            </Link>
            {' · '}
            <Link to="/privacy" className="transition-colors hover:text-accent-400">
              Privacy Policy
            </Link>
          </p>
        </div>
      </section>

      <LynxFooter />
    </div>
  );
};

export default LynxSupport;
