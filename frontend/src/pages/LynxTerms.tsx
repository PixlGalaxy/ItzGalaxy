import React from 'react';
import { Link } from 'react-router-dom';
import LynxNav from '../components/LynxNav';
import LynxFooter from '../components/LynxFooter';
import { LYNX_CONTACT, LYNX_SOURCE } from '../lynxSite';

interface Section {
  id: string;
  title: string;
  items: string[];
}

const sections: Section[] = [
  {
    id: '1',
    title: '1. Agreeing to these terms',
    items: [
      '1.1. These Terms of Service cover Lynx: the Discord bot, its node bots and the Activity panel that opens inside Discord.',
      '1.2. Adding Lynx to a server, or using any of its commands or its panel, means you accept these terms. If you do not accept them, remove the bot and stop using it.',
      '1.3. Lynx is operated by ItzGalaxy Web Services. It is offered free of charge, with no paid tier and no advertising.',
    ],
  },
  {
    id: '2',
    title: '2. Using Lynx',
    items: [
      "2.1. You must also follow Discord's Terms of Service and Community Guidelines. Anything that breaks them also breaks these terms.",
      '2.2. Whoever adds Lynx to a server is responsible for how it is used there, including which roles may control playback and which channels it may join.',
      '2.3. You may not use Lynx to break the law, to harass anyone, to get around a platform restriction, or to put load on the service on purpose — for example by automating commands or flooding the queue.',
      '2.4. You may not resell access to the instance we host, or present it as your own service.',
    ],
  },
  {
    id: '3',
    title: '3. Music and other content',
    items: [
      '3.1. Lynx does not host any music. It finds and streams audio from third-party sources such as YouTube, YouTube Music, Spotify, Apple Music and the other sites it supports, on request.',
      '3.2. When you play something, you are using those services as well, and their own terms and copyright rules apply to you.',
      '3.3. You are responsible for what you ask Lynx to play. Do not use it to distribute material you have no right to share.',
      '3.4. Lyrics are fetched from LRCLIB and belong to their respective owners. Cover art, titles and artist names come from the source platforms.',
      '3.5. If you hold rights to content and believe Lynx is being used to infringe them, write to us and we will act on it.',
    ],
  },
  {
    id: '4',
    title: '4. The panel',
    items: [
      '4.1. The panel is a Discord Activity. It only opens from inside Discord, from the voice channel you are in; it is not a website you can visit on your own.',
      '4.2. Opening it signs you in with Discord so Lynx knows who you are and which server you are in. That session is temporary and expires on its own.',
      '4.3. Everyone in the voice channel sees the same queue and the same playback position. Treat what you add there as visible to that channel.',
    ],
  },
  {
    id: '5',
    title: '5. Your data',
    items: [
      '5.1. What Lynx stores, what it is used for and how to delete it is set out in the Privacy Policy, which is part of these terms.',
      '5.2. You can switch off your listening history or delete everything Lynx holds about you at any time, from the panel.',
    ],
  },
  {
    id: '6',
    title: '6. Availability',
    items: [
      '6.1. Lynx is provided "as is" and "as available", with no warranty of any kind. We do not promise it will be online, uninterrupted or free of errors.',
      '6.2. The service runs on hardware we maintain. It may be restarted, moved or taken down for maintenance; planned downtime is announced in the panel ahead of time where possible.',
      '6.3. Features may change or be removed. A third-party source may stop working at any time, for reasons outside our control.',
    ],
  },
  {
    id: '7',
    title: '7. Limitation of liability',
    items: [
      '7.1. To the fullest extent the law allows, ItzGalaxy Web Services is not liable for any indirect, incidental, special or consequential damages arising from your use of Lynx.',
      '7.2. This includes lost data, lost queues or playlists, interrupted playback, and anything that follows from a third-party service changing or failing.',
      '7.3. Nothing here limits liability that cannot be limited by law.',
    ],
  },
  {
    id: '8',
    title: '8. Suspension',
    items: [
      '8.1. We may stop serving a user or a server at any time, without notice, if these terms are broken or if the service is being abused.',
      '8.2. You may stop using Lynx whenever you like by removing it from your server. Deleting your stored data is a separate action, available in the panel.',
    ],
  },
  {
    id: '9',
    title: '9. Open source',
    items: [
      '9.1. The source code of Lynx is public and released under AGPL-3.0 with the Commons Clause. These terms cover the instance we host, not your own copy.',
      '9.2. If you run Lynx yourself, you are the operator of that instance and these terms do not apply to it.',
    ],
  },
  {
    id: '10',
    title: '10. Changes and contact',
    items: [
      '10.1. These terms may be updated. Continuing to use Lynx after a change means you accept the new version.',
      `10.2. Questions about these terms go to ${LYNX_CONTACT}.`,
    ],
  },
];

const LynxTerms: React.FC = () => {
  return (
    <div className="lynx-site flex min-h-screen flex-col">
      <title>Terms of Service · Lynx</title>
      <meta name="description" content="The terms that cover using the Lynx Discord music bot and its panel." />
      <LynxNav />

      <section className="lynx-hero-glow border-b border-line px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-accent-400 uppercase">Legal</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-fg">Terms of Service</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            For the Lynx bot and panel hosted by ItzGalaxy. Read the{' '}
            <Link to="/privacy" className="text-accent-400 hover:underline">
              Privacy Policy
            </Link>{' '}
            as well — it is part of these terms.
          </p>
        </div>
      </section>

      <section className="flex-1 px-5 py-14">
        <div className="mx-auto max-w-3xl space-y-4">
          {sections.map((s) => (
            <article key={s.id} className="rounded-2xl border border-line bg-surface p-6">
              <h2 className="text-base font-semibold text-fg">{s.title}</h2>
              {s.items.map((item, i) => (
                <p key={i} className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item}
                </p>
              ))}
            </article>
          ))}

          <p className="pt-4 text-center text-xs text-muted">
            The source code is available at{' '}
            <a
              href={LYNX_SOURCE}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono transition-colors hover:text-accent-400"
            >
              {LYNX_SOURCE.replace('https://', '')}
            </a>
            .
          </p>
        </div>
      </section>

      <LynxFooter />
    </div>
  );
};

export default LynxTerms;
