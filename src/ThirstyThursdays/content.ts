import flyerSmall from './assets/flyers/20270121-proyecto-small.jpg';
import flyerLarge from './assets/flyers/20270121-proyecto-large.jpg';

// All editable content lives here (or is passed in as props), so events,
// organizations, and artists can be added without touching the page structure.
// Values in [brackets] are placeholders from the copy doc awaiting real info.

export interface Organization {
  name: string;
  description: string;
  url?: string;
  /** Where "Donate Now" goes (the organization's donation page). Until set, the button shows but is inactive. */
  donateUrl?: string;
  /** Square logo (imported asset or hosted URL), shown on the event card. Omit for no logo. */
  logo?: string;
}

export interface ArtistLink {
  label: string;
  url: string;
}

export interface Artist {
  name: string;
  bio?: string;
  /** Optional override (imported asset or hosted URL). Normally leave unset: the photo is found by name in assets/DJHeadshots or assets/PerformerHeadshots. */
  image?: string;
  links?: ArtistLink[];
}

export interface LineupAct {
  name: string;
  /** Instagram (or other) link. Without one the name shows as plain text. */
  url?: string;
}

export interface EntertainmentGroup {
  /** Heading for the group, e.g. "Gogo Dancers". */
  label: string;
  acts: LineupAct[];
}

export interface TTEvent {
  id: string;
  /** Local calendar date, YYYY-MM-DD. */
  date: string;
  /** 24h local time, HH:mm. */
  time: string;
  /** Posh event page. */
  ticketUrl?: string;
  /** Event flyer, shown in the hero while this is the next event. Clicking it opens `large` (or `src` if there's no large version) in a modal. Portrait (4:5) or square both work. */
  flyer?: { src: string; large?: string; alt?: string };
  /** Leave unset until announced; the event then shows as "coming soon". */
  organization?: Organization;
  /** DJs for the night. Shown first, under the ticket button. Each can link to their Instagram. */
  djs?: LineupAct[];
  /** Other entertainment, which can change every month (or be left out). Each group gets its own label, e.g. "Gogo Dancers". */
  entertainment?: EntertainmentGroup[];
  /** Sponsors for the night, shown after the lineup on the event card. Each can link out. */
  sponsors?: LineupAct[];
}

export interface ImpactStats {
  raised: string;
  organizations: string;
  events: string;
  guests: string;
}

export interface ContactInfo {
  instagramHandle: string;
  instagramUrl: string;
}

export interface FormConfig {
  /** Worker URL that verifies Turnstile and emails the message. The recipient lives server-side. */
  endpoint: string;
  /** Public Turnstile site key (safe to ship in the page). */
  turnstileSiteKey: string;
}

export interface Venue {
  name: string;
  url: string;
  addressLines: string[];
}

export interface ThirstyThursdaysContent {
  /** The Our Impact section stays hidden until there is real history to show. */
  showImpact: boolean;
  venue: Venue;
  events: TTEvent[];
  organizations: Organization[];
  /** Shown first, above the DJs. Empty shows a "lineup coming soon" note. */
  performers: Artist[];
  djs: Artist[];
  impact: ImpactStats;
  contact: ContactInfo;
  form: FormConfig;
  /** "Brought to you by" credit in the footer. Leave `url` unset until we have a link; the logo then just isn't clickable. */
  broughtBy: { name: string; url?: string };
  copyrightYear: string;
}

export const defaultContent: ThirstyThursdaysContent = {
  showImpact: false,

  venue: {
    name: 'The Brass Rail',
    url: 'https://thebrassrailsd.com/',
    addressLines: ['3796 Fifth Avenue', 'San Diego, CA 92103'],
  },

  events: [

    {
      id: '20270121-proyecto',
      date: '2027-01-21',
      time: '21:00',
      // ticketUrl: 'https://posh.vip/e/...',
      flyer: { src: flyerSmall, large: flyerLarge },
      organization: {
        name: 'Proyecto Trans Latinas',
        description:
          'Proyecto’s mission is to promote the empowerment, safety, dignity, and liberation of the LGBTQ+ Latinx ' +
          'community through radical mutual aid, comprehensive advocacy, and culturally affirming support. ' +
          'Proyecto focuses on social services, HIV/STI prevention, and advocacy & empowerment. ' +
          'Thirsty Thursdays is proud to have Proyecto Trans Latinas as its first featured organization!',
        url: 'https://proyectotranslatinas.org/',
        donateUrl: 'https://buy.stripe.com/cNi14m0E25u8dGV2B343S00',
      },
      djs: [
        { name: 'Arcade', url: 'https://www.instagram.com/lisancecco/' },
        { name: '5 a.m. Club', url: 'https://www.instagram.com/5amclub_music/' },
        { name: 'ESCAPEHATCH', url: 'https://www.instagram.com/djescapehatch/' },
      ],
      entertainment: [
        { label: 'Gogo Dancers', 
          acts: [
            { name: 'Ethereal Angel', url: 'https://www.instagram.com/angel_eterea/' },
            { name: 'Bianca Tiger', url: 'https://www.instagram.com/biancatigerrrr/' },
            { name: 'Hoochie', url: 'https://www.instagram.com/tinoglamour/' },
          ]
        }
      ],
      sponsors: [
        { name: 'FLUX', url: 'https://www.instagram.com/flux_ahf/' },
      ],
    }
  ],

  organizations: [
    {
      name: 'Proyecto Trans Latinas',
      description: 'Proyecto’s mission is to promote the empowerment, safety, dignity, and liberation of the LGBTQ+ ' +
      'Latinx community through radical mutual aid, comprehensive advocacy, and culturally affirming support. ' +
      'Proyecto focuses on social services, HIV/STI prevention, and advocacy & empowerment.',
      url: 'https://proyectotranslatinas.org/',
    }
    /*{
      name: '[Organization Name]',
      description: '[Short 1–2 sentence description.]',
      url: '#',
    },
    {
      name: '[Organization Name]',
      description: '[Short 1–2 sentence description.]',
      url: '#',
    },*/
  ],

  performers: [
    
    {
      name: 'Bianca Tiger',
      //bio: 'Test',
      links: [{ label: 'Instagram', url: 'https://www.instagram.com/biancatigerrrr/' }],
    },
    {
      name: 'Ethereal Angel',
      //bio: 'Test',
      links: [{ label: 'Instagram', url: 'https://www.instagram.com/angel_eterea/' }],
    },
    {
      name: 'Hoochie',
      //bio: 'Test',
      links: [{ label: 'Instagram', url: 'https://www.instagram.com/tinoglamour/' }],
    },
  ],

  djs: [
    
    {
      name: '5 a.m. Club',
      bio: 'Thirsty Thursdays co-founder and local San Diego house DJ who’s played at Nova, Bloom, Spin, and Avenue PB.',
      links: [{ label: 'Instagram', url: 'https://www.instagram.com/5amclub_music/' }],
    },
    {
      name: 'Arcade',
      bio: 'A San Diego-based DJ with a passion for music. His sets blend a variety of sounds, from house and disco to techno, hardgroove, and breaks.',
      links: [{ label: 'Instagram', url: 'https://www.instagram.com/lisancecco/' }],
    },
    {
      name: 'ESCAPEHATCH',
      bio: 'Local DJ legend and producer extraordinaire.',
      links: [{ label: 'Instagram', url: 'https://www.instagram.com/djescapehatch/' }],
    },
  ],

  impact: {
    raised: '$[Amount]',
    organizations: '[Number]',
    events: '[Number]',
    guests: '[Number]',
  },

  form: {
    endpoint: 'https://thirsty-thursdays-contact.thirstythursdays.workers.dev',
    turnstileSiteKey: '0x4AAAAAAFP3mj0HAA6s7nv6',
  },

  contact: {
    instagramHandle: '@thirstythursdays.sd',
    instagramUrl: 'https://www.instagram.com/thirstythursdays.sd/',
  },

  broughtBy: {
    name: 'Meet You There Productions',
    // url: 'https://...', // waiting on the link
  },

  copyrightYear: '2026',
};
