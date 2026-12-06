import React from 'react';
import { Link } from 'react-router-dom';
import { EyeOff, Trash2 } from 'lucide-react';
import LynxNav from '../components/LynxNav';
import LynxFooter from '../components/LynxFooter';
import { LYNX_CONTACT } from '../lynxSite';

interface Section {
  id: string;
  title: string;
  items: string[];
}

interface Group {
  heading: string;
  sections: Section[];
}

const groups: Group[] = [
  {
    heading: 'What is stored',
    sections: [
      {
        id: 's1',
        title: '1. Your listening, while history is on',
        items: [
          '1.1. The last 2000 different songs you asked for: title, artist, link, how many times you played each one and when you last played it.',
          '1.2. Your Like and Dislike votes on songs.',
          '1.3. A taste profile worked out from the two above: a set of genres with weights. Nobody else can see it.',
          '1.4. Links between you and listeners with a similar taste. These carry no name and are never shown to anyone.',
        ],
      },
      {
        id: 's2',
        title: '2. Things you save',
        items: [
          '2.1. The playlists and albums you add: name, cover image, platform and link, so the Playlists tab can show them.',
          '2.2. Your panel settings: language, theme, accent colour and the history switch itself.',
        ],
      },
      {
        id: 's3',
        title: '3. While the panel is open',
        items: [
          '3.1. A temporary session holding your Discord user id, username, display name and avatar, plus the server and the channel the panel was opened from.',
          '3.2. The session is stored as a hash, expires on its own, and is only there so the panel knows who is pressing the buttons.',
        ],
      },
      {
        id: 's4',
        title: '4. Per server, not per person',
        items: [
          '4.1. Server settings: DJ mode, who the DJs are, vote to skip, queue length, default volume and which channels Lynx may use.',
          '4.2. The current queue and playback position, so a restart can pick up where it left off.',
          '4.3. A cache of song metadata and genre tags. It describes music, not people.',
        ],
      },
    ],
  },
  {
    heading: 'What is not',
    sections: [
      {
        id: 'n1',
        title: '5. What Lynx never sees',
        items: [
          '5.1. Your messages. Lynx connects to Discord asking only for the Guilds and Voice States permissions, so Discord does not send it message content at all — it only receives the slash commands you deliberately run and the button presses in the panel.',
          '5.2. Your voice. The bots send audio to the channel; they never record or listen to it.',
          '5.3. Your email, your password or any payment detail. Lynx has no accounts of its own and nothing is ever paid for.',
        ],
      },
      {
        id: 'n2',
        title: '6. What we never do with it',
        items: [
          '6.1. Your data is not sold, rented or handed to anyone.',
          '6.2. There is no advertising and no advertising profile.',
          '6.3. Your history and taste are never shown to other users, in your server or anywhere else.',
        ],
      },
    ],
  },
  {
    heading: 'Your controls',
    sections: [
      {
        id: 'c1',
        title: '7. Turning your history off',
        items: [
          '7.1. The switch is in the panel, under your account. Turn it off and nothing new is recorded.',
          '7.2. While it is off, Like, Dislike and the /ai radio are disabled for you, you are left out of other people’s recommendations, and new playlists are not saved.',
          '7.3. What was already stored stays until you delete it, which is a separate action.',
        ],
      },
      {
        id: 'c2',
        title: '8. Deleting everything',
        items: [
          '8.1. "Delete my data" in the panel removes, immediately and for good, your listening history, your Like and Dislike votes, your taste profile, your similarity links in both directions, and your saved playlists.',
          '8.2. Your panel settings (language, theme, accent and the history switch) are kept, so the panel still looks the way you left it.',
          '8.3. Deletion cannot be undone, and we hold no backup copy of it to restore.',
        ],
      },
    ],
  },
  {
    heading: 'Everything else',
    sections: [
      {
        id: 't1',
        title: '9. Other services involved',
        items: [
          '9.1. Discord: it tells Lynx who you are and which voice channel you are in, and carries the audio. Discord’s own privacy policy covers that.',
          '9.2. The music sources — YouTube, YouTube Music, Spotify, Apple Music and the other supported sites — receive the request for the song, from our server rather than from you.',
          '9.3. Last.fm and MusicBrainz are asked about genres for a track. They are sent the song, never anything about you.',
          '9.4. LRCLIB provides the lyrics, asked for by song.',
          '9.5. There is no analytics service, no tracking pixel and no third-party cookie anywhere in the panel.',
        ],
      },
      {
        id: 't2',
        title: '10. Keeping it, and keeping it safe',
        items: [
          '10.1. Everything lives in one database on the server that runs Lynx, operated by ItzGalaxy Web Services.',
          '10.2. Panel sessions expire on their own. Cached song metadata expires after a few days. Your own data stays until you turn history off or delete it.',
          '10.3. Access is limited to the operator of the service. No method of storage is perfectly secure, and we do not claim otherwise.',
        ],
      },
      {
        id: 't3',
        title: '11. Age, self-hosting and changes',
        items: [
          '11.1. Lynx follows Discord’s minimum age. It is not aimed at children below it, and we do not knowingly keep data from them.',
          '11.2. If you run your own copy of Lynx, its data lives on your server and this policy does not cover it.',
          `11.3. This policy may change; the page will say so. Questions, or a request about your data, go to ${LYNX_CONTACT}.`,
        ],
      },
    ],
  },
];

const LynxPrivacy: React.FC = () => {
  return (
    <div className="lynx-site flex min-h-screen flex-col">
      <title>Privacy Policy · Lynx</title>
      <meta
        name="description"
        content="What Lynx keeps about you, what it is used for, and how to switch it off or delete it."
      />
      <LynxNav />

      <section className="lynx-hero-glow border-b border-line px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-accent-400 uppercase">Legal</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-fg">Privacy Policy</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            What Lynx keeps about you, and how to turn it off. The{' '}
            <Link to="/terms" className="text-accent-400 hover:underline">
              Terms of Service
            </Link>{' '}
            cover the rest.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
              <EyeOff size={20} className="mt-0.5 flex-shrink-0 text-accent-400" strokeWidth={1.8} />
              <div>
                <h2 className="text-sm font-semibold text-fg">You can switch it off</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Everything personal Lynx keeps comes from your listening history, and that has a
                  switch in the panel.
                </p>
              </div>
            </div>
            <div className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
              <Trash2 size={20} className="mt-0.5 flex-shrink-0 text-rose-400" strokeWidth={1.8} />
              <div>
                <h2 className="text-sm font-semibold text-fg">You can delete it</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  One button in the panel wipes your history, votes, taste and playlists. It happens
                  at once and cannot be undone.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex-1 px-5 py-14">
        <div className="mx-auto max-w-3xl">
          {groups.map((group) => (
            <div key={group.heading} className="mb-12 last:mb-0">
              <h2 className="mb-4 text-xs font-semibold tracking-wider text-accent-400 uppercase">
                {group.heading}
              </h2>
              <div className="space-y-4">
                {group.sections.map((s) => (
                  <article key={s.id} className="rounded-2xl border border-line bg-surface p-6">
                    <h3 className="text-base font-semibold text-fg">{s.title}</h3>
                    {s.items.map((item, i) => (
                      <p key={i} className="mt-2.5 text-sm leading-relaxed text-muted">
                        {item}
                      </p>
                    ))}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <LynxFooter />
    </div>
  );
};

export default LynxPrivacy;
