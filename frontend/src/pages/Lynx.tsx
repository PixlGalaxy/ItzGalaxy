import React from 'react';
import {
  ArrowUpRight,
  Check,
  Globe,
  ListMusic,
  MicVocal,
  Radio,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Users,
} from 'lucide-react';
import LynxNav from '../components/LynxNav';
import LynxFooter from '../components/LynxFooter';
import { LYNX_BOTS, LYNX_DISCORD, LYNX_INVITE, LYNX_SOURCE } from '../lynxSite';

const features = [
  {
    Icon: Radio,
    title: 'AI radio',
    desc:
      'Start a station from your own taste with /ai. Like and Dislike tune it as it plays, and it can blend the taste of everyone in the channel.',
  },
  {
    Icon: Users,
    title: 'Jam across channels',
    desc:
      'Play the same song in several voice channels at once, in your server or in others. Everyone hears the same moment; volume stays per channel.',
  },
  {
    Icon: ListMusic,
    title: 'Your playlists, saved',
    desc:
      'Lists you add from Spotify, YouTube, YouTube Music or Apple Music stay in the Playlists tab with their covers. Pin the ones you keep coming back to.',
  },
  {
    Icon: MicVocal,
    title: 'Lyrics in sync',
    desc:
      'Lyrics come from LRCLIB and scroll in time with the song inside the panel, so the whole channel can follow along.',
  },
  {
    Icon: Globe,
    title: 'Plenty of sources',
    desc:
      'YouTube, YouTube Music, Spotify and Apple Music links or plain searches, plus SoundCloud, Bandcamp, Vimeo, Twitch, Mixcloud and more.',
  },
  {
    Icon: SlidersHorizontal,
    title: 'Controls per server',
    desc:
      'DJ mode, vote to skip, queue length, default volume and which channels Lynx may use — set once, applied to everyone.',
  },
];

const shots = [
  {
    src: '/Lynx/panel-radio.webp',
    alt: 'The Radio tab of the Lynx panel',
    label: 'Radio',
    note: 'The mix it is building, and why it picked each song.',
  },
  {
    src: '/Lynx/panel-queue.webp',
    alt: 'The queue in the Lynx panel',
    label: 'Queue',
    note: 'Paste a link, search, or drag songs into a new order.',
  },
  {
    src: '/Lynx/panel-lyrics.webp',
    alt: 'Lyrics in sync in the Lynx panel',
    label: 'Lyrics',
    note: 'Scrolling in time with whatever is playing.',
  },
];

const commands = [
  { name: '/play', desc: 'Play a song, a playlist or a search' },
  { name: '/playlist', desc: 'Play one of your saved playlists' },
  { name: '/ai', desc: 'Start a radio based on your taste' },
  { name: '/queue', desc: 'Show the queue' },
  { name: '/nowplaying', desc: 'Show the current song' },
  { name: '/lyrics', desc: 'Show the lyrics of the current song or of a search' },
  { name: '/skip', desc: 'Skip the current song (or vote to skip)' },
  { name: '/pause', desc: 'Pause the music' },
  { name: '/resume', desc: 'Resume the music' },
  { name: '/stop', desc: 'Stop the music, clear the queue and leave' },
  { name: '/shuffle', desc: 'Shuffle the queue' },
  { name: '/loop', desc: 'Loop the current song or the whole queue' },
  { name: '/volume', desc: 'Set the volume, from 10 to 100' },
  { name: '/remove', desc: 'Remove a song from the queue' },
  { name: '/move', desc: 'Move a song in the queue' },
  { name: '/skipto', desc: 'Jump to a position in the queue' },
  { name: '/panel', desc: 'Open the Lynx panel' },
  { name: '/about', desc: 'Show information about Lynx' },
];

const rises = ['lynx-d1', 'lynx-d2', 'lynx-d3', 'lynx-d4', 'lynx-d5'];

const [mainBot, ...nodeBots] = LYNX_BOTS;

const Lynx: React.FC = () => {
  return (
    <div className="lynx-site flex min-h-screen flex-col">
      <title>Lynx - Music for your Discord voice channels</title>
      <meta
        name="description"
        content="Lynx is a Discord music bot with a panel that opens right inside Discord: queue, AI radio, synced lyrics, saved playlists and jam across voice channels."
      />
      <LynxNav />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="lynx-hero-glow border-b border-line px-5 pt-20 pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <img src="/Lynx/lynx-mark.svg" alt="Lynx" className="lynx-rise mx-auto size-24 md:size-28" />
          <h1 className="lynx-rise lynx-d1 mt-8 text-6xl font-semibold tracking-tight text-fg md:text-7xl">
            Lynx
          </h1>
          <p className="lynx-rise lynx-d2 mt-4 text-xl font-medium text-fg/80 md:text-2xl">
            Music for your voice channels
          </p>
          <p className="lynx-rise lynx-d3 mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
            A panel that opens right inside Discord. Queue, radio, lyrics and playlists, without
            anyone leaving the call.
          </p>
          <div className="lynx-rise lynx-d4 mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={LYNX_INVITE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-lg bg-accent-500 px-6 text-sm font-semibold text-white shadow-sm shadow-accent-500/25 transition-colors hover:bg-accent-600"
            >
              Add Lynx to Discord
            </a>
            <a
              href={LYNX_SOURCE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-surface px-5 text-sm font-medium text-fg transition-colors hover:bg-surface-2"
            >
              <Star size={15} /> Star on GitHub
            </a>
          </div>
          <p className="lynx-rise lynx-d5 mt-6 text-xs text-muted">
            Free, no ads, and the source is public.
          </p>
        </div>
      </section>

      {/* ── The panel ────────────────────────────────────────────────── */}
      <section className="border-b border-line px-5 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <img
              src="/Lynx/panel-player.webp"
              alt="The Lynx panel playing a song inside Discord"
              className="w-full rounded-2xl border border-line shadow-2xl shadow-black/40"
            />
          </div>
          <div className="md:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-accent-400 uppercase">The panel</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-fg">It opens inside Discord</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Lynx ships as a Discord Activity, so the panel runs in the call itself — no browser
              tab, no second app. Everyone in the channel sees the same queue and the same song at
              the same point.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'Drag the slider to move through a song — only the panel can do that.',
                'Reorder the queue by dragging, or add a song to play next.',
                'Pick your theme, accent colour and language; it is yours alone.',
              ].map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm text-muted">
                  <Check size={16} className="mt-0.5 flex-shrink-0 text-accent-400" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────── */}
      <section className="border-b border-line px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-accent-400 uppercase">What it does</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-fg">More than a queue</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ Icon, title, desc }, idx) => (
              <div
                key={title}
                className={`lynx-rise ${rises[idx % rises.length]} rounded-2xl border border-line bg-surface p-6 transition-colors hover:bg-surface-2`}
              >
                <div className="inline-flex size-10 items-center justify-center rounded-xl bg-accent-500/12 text-accent-400">
                  <Icon size={19} strokeWidth={1.8} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-fg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Screenshots ──────────────────────────────────────────────── */}
      <section className="border-b border-line px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-accent-400 uppercase">A look inside</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-fg">Every tab of the panel</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {shots.map((shot, idx) => (
              <figure
                key={shot.label}
                className={`lynx-rise ${rises[idx % rises.length]} overflow-hidden rounded-2xl border border-line bg-surface`}
              >
                <img src={shot.src} alt={shot.alt} className="aspect-video w-full object-cover" />
                <figcaption className="border-t border-line p-4">
                  <span className="text-sm font-semibold text-fg">{shot.label}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{shot.note}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bots and nodes ───────────────────────────────────────────── */}
      <section className="border-b border-line px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-accent-400 uppercase">
              Add them to your server
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-fg">One bot per voice channel</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Each bot holds one voice channel at a time. Add the main one to get the commands and
              the panel; add a node for every extra channel that should be able to play something
              else at the same moment. Lynx picks whichever is free, main first.
            </p>
          </div>

          {/* Main bot, on its own */}
          <a
            href={mainBot.invite}
            target="_blank"
            rel="noopener noreferrer"
            className="lynx-rise group mt-10 flex flex-col items-center gap-6 rounded-2xl border border-accent-500/35 bg-surface p-7 transition-colors hover:bg-surface-2 sm:flex-row sm:p-8"
          >
            <img src="/Lynx/lynx-badge.webp" alt="" className="size-20 flex-shrink-0 rounded-[22%]" />
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
                <h3 className="text-xl font-semibold text-fg">{mainBot.name}</h3>
                <span className="rounded-full bg-accent-500/15 px-2 py-0.5 text-[11px] font-semibold text-accent-400">
                  Start here
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {mainBot.role}. This is the one that answers the slash commands and serves the panel,
                so every server needs it.
              </p>
            </div>
            <span className="inline-flex h-10 flex-shrink-0 items-center gap-1.5 rounded-lg bg-accent-500 px-5 text-sm font-semibold text-white transition-colors group-hover:bg-accent-600">
              Add to Discord <ArrowUpRight size={15} />
            </span>
          </a>

          {/* Nodes, underneath */}
          <p className="mt-10 mb-4 text-xs font-semibold tracking-wider text-muted uppercase">
            Extra voice nodes — optional
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {nodeBots.map((bot, idx) => (
              <a
                key={bot.name}
                href={bot.invite}
                target="_blank"
                rel="noopener noreferrer"
                className={`lynx-rise ${rises[idx % rises.length]} group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:bg-surface-2`}
              >
                <img src="/Lynx/lynx-badge-node.webp" alt="" className="size-12 flex-shrink-0 rounded-[22%]" />
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-fg">{bot.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{bot.role}</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent-400">
                    Add to Discord <ArrowUpRight size={12} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Commands ─────────────────────────────────────────────────── */}
      <section className="border-b border-line px-5 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-accent-400 uppercase">Slash commands</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-fg">Type them in any channel</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Use them from a text channel while you are in a voice channel. Everything here is also
              a button in the panel.
            </p>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="grid sm:grid-cols-2">
              {commands.map((cmd) => (
                <div
                  key={cmd.name}
                  className="flex items-baseline gap-3 border-b border-line px-5 py-3.5 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
                >
                  <code className="flex-shrink-0 font-mono text-sm font-medium text-accent-400">
                    {cmd.name}
                  </code>
                  <span className="text-sm leading-snug text-muted">{cmd.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Closing ──────────────────────────────────────────────────── */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-fg">Free, and open source</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
            Lynx costs nothing, shows no ads and its code is public. Host it yourself, or add the one
            we run and let us keep the servers warm.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={LYNX_INVITE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-lg bg-accent-500 px-6 text-sm font-semibold text-white shadow-sm shadow-accent-500/25 transition-colors hover:bg-accent-600"
            >
              Add Lynx to Discord
            </a>
            <a
              href={LYNX_SOURCE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-surface px-5 text-sm font-medium text-fg transition-colors hover:bg-surface-2"
            >
              Read the source
            </a>
          </div>
          <p className="mt-6 text-xs text-muted">
            Questions, or want to hear what is coming?{' '}
            <a
              href={LYNX_DISCORD}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent-400 transition-colors hover:text-accent-300"
            >
              Join the Lynx Discord
            </a>
            .
          </p>
          <p className="mt-10 inline-flex items-center gap-2 text-xs text-muted">
            <ShieldCheck size={14} />
            Your listening history is yours: switch it off or delete it from the panel at any time.
          </p>
        </div>
      </section>

      <LynxFooter />
    </div>
  );
};

export default Lynx;
