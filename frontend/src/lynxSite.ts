// The Lynx site ships inside the same build as itzgalaxy.com. Nginx Proxy Manager forwards
// lynx.itzgalaxy.com to this container keeping the original Host, so the router switches on it:
// on that subdomain the landing page is the root, everywhere else it lives under /lynx.
export const ON_LYNX_HOST =
  typeof window !== 'undefined' && window.location.hostname.split('.')[0] === 'lynx';

/** Paths that belong to the Lynx site, so the ItzGalaxy navbar can step aside. */
export const LYNX_PATHS = ['/lynx', '/terms', '/privacy', '/support'];

export const lynxHome = ON_LYNX_HOST ? '/' : '/lynx';

// Invite permissions, mirrored from src/discord/registry.rs in the bot:
// View Channel + Send Messages + Connect + Speak, and Create Invite on the main bot so
// "Invite to jam" can hand out a link.
const NODE_PERMISSIONS = (1 << 10) | (1 << 11) | (1 << 20) | (1 << 21); // 3148800
const MAIN_PERMISSIONS = NODE_PERMISSIONS | 1; // 3148801

const invite = (clientId: string, permissions: number) =>
  `https://discord.com/oauth2/authorize?client_id=${clientId}` +
  `&scope=bot%20applications.commands&permissions=${permissions}`;

export interface LynxBot {
  name: string;
  role: string;
  /** Tailwind gradient stops that give each bot its own accent in the cards. */
  accent: string;
  invite: string;
  main: boolean;
}

// One Discord application per voice channel Lynx can hold at the same time in a server.
// The main bot answers the slash commands, serves the Activity panel and plays music; the
// nodes only carry audio, so a second or third channel can listen to something else at once.
export const LYNX_BOTS: LynxBot[] = [
  {
    name: 'Lynx',
    role: 'Main bot · commands, panel and music',
    accent: 'from-cyan-400 to-teal-400',
    invite: invite('881730763907792907', MAIN_PERMISSIONS),
    main: true,
  },
  {
    name: 'Lynx Node 1',
    role: 'Voice only · a second channel at the same time',
    accent: 'from-rose-400 to-red-500',
    invite: invite('889492220519010325', NODE_PERMISSIONS),
    main: false,
  },
  {
    name: 'Lynx Node 2',
    role: 'Voice only · a third channel at the same time',
    accent: 'from-violet-400 to-purple-500',
    invite: invite('1579284882121687213', NODE_PERMISSIONS),
    main: false,
  },
  {
    name: 'Lynx Node 3',
    role: 'Voice only · a fourth channel at the same time',
    accent: 'from-slate-400 to-gray-600',
    invite: invite('913218158482063390', NODE_PERMISSIONS),
    main: false,
  },
];

export const LYNX_INVITE = LYNX_BOTS[0].invite;
/** Community and support server for the bot. */
export const LYNX_DISCORD = 'https://discord.gg/ttyyqrQXZG';

export const LYNX_SOURCE = 'https://github.com/PixlGalaxy/Lynx';
export const LYNX_ISSUES = `${LYNX_SOURCE}/issues`;
export const LYNX_CONTACT = 'contact@itzgalaxy.com';
