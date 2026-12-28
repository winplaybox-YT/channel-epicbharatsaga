import { SAGA_TEASER_CROP } from "@winplaybox-yt/style-divine-painted";
import { episodeInfo, epicBharatSagaForDay, SEASONS } from "../content/vishnu-season";
import { seasonLongForPost } from "../content/season-long";
import { lookFor } from "./looks";
import { CHANNEL, dateOfPost, SCHEDULE, WEEKLY, type ChannelId } from "./schedule";

const ORDINAL = ["pehla", "doosra", "teesra", "chautha", "paanchva", "chhatha", "saatva", "aathva", "nauva", "dasva"];

export const CHANNELS = {
  epicbharatsaga: {
    name: "EpicBharatSaga",
    composition: "EpicBharatSaga",
    ...SCHEDULE[CHANNEL],
    narrated: true,
    autoPublish: true,
    youtubeTokenSecret: "YT_TOKEN_EPICBHARATSAGA",
    metaSecretPrefix: "META_EBS",
    youtubeHandle: "@EpicBharatSaga",
    pinterestSecretPrefix: "PINTEREST_EBS",
    resolve: (n: number) => {
      const props = epicBharatSagaForDay(n);
      const style = lookFor(n, dateOfPost(CHANNEL, n));
      return style ? { ...props, style } : props;
    },
    meta: (n: number) => {
      const info = episodeInfo(n);
      if (!info) throw new Error(`EpicBharatSaga EP${n}: no season planned`);
      const { season, local, name } = info;
      const nice = name.split(" ").map((w) => w.charAt(0) + w.slice(1).toLowerCase()).join(" ");
      const ep = String(local).padStart(2, "0");
      const title = season.id === "vishnu"
        ? `Vishnu ka ${ORDINAL[local - 1] ?? `${local}th`} avatar: ${nice} 🙏 | EP ${ep} #shorts`
        : `${season.short}: ${nice} 🙏 | ${season.name.replace(" SEASON", "")} EP ${ep} #shorts`;
      return {
        title,
        description: `${season.name} · EP ${ep}/${season.outline.length} — ${name}\nSanatan Dharma ki kahaniyaan, roz ek naya episode.\n\nSubscribe @EpicBharatSaga\n${season.hashtags} #hindumythology #shorts`,
        tags: ["sanatan dharma", ...season.tags, name.toLowerCase(), "hindu mythology", "epic bharat saga", "shorts"],
        caption: `${season.name} · EP ${ep} — ${nice} 🙏\n${season.hashtags} #reels`,
        language: "hi",
        categoryId: "27"
      };
    }
  },
  "ebs-season-long": {
    name: "EpicBharatSaga Season (long)",
    composition: "EpicBharatSagaLong",
    ...SCHEDULE[WEEKLY],
    longForm: true,
    socialAccount: "epicbharatsaga",
    narrated: true,
    autoPublish: true,
    youtubeTokenSecret: "YT_TOKEN_EPICBHARATSAGA",
    metaSecretPrefix: "META_EBS",
    youtubeHandle: "@EpicBharatSaga",
    pinterestSecretPrefix: "PINTEREST_EBS",
    resolve: (n: number) => seasonLongForPost(n),
    meta: (n: number) => {
      const p = seasonLongForPost(n);
      const season = SEASONS[n - 1]!;
      const nice = (w: string) => w.split(" ").map((x) => x.charAt(0) + x.slice(1).toLowerCase()).join(" ");
      const names = season.outline.map(nice);
      const title = season.id === "vishnu"
        ? "Vishnu ke 10 Avatar — Poori Kahani | Dashavatar Story in Hindi | Epic Bharat Saga"
        : `${season.short} ki ${season.outline.length} Kahaniyaan — Poori Kahani Ek Video Mein | ${nice(season.name)} | Epic Bharat Saga`;
      const introSec = p.scenes.slice(0, p.introScenes).reduce((a, s) => a + s.seconds, 0);
      const firstLen = p.scenes.slice(p.chapters[0]!.startScene, p.chapters[1]?.startScene ?? p.outroScene).reduce((a, s) => a + s.seconds, 0);
      return {
        title,
        description: [
          `${nice(season.name)} ki saari kahaniyaan, shuru se ant tak, ek hi video mein.`,
          "", "Is video mein:", ...names.map((x, i) => `${String(i + 1).padStart(2, "0")}. ${x}`), "",
          "Har kahani Puranon, Valmiki Ramayan aur Mahabharat par aadharit hai.",
          "Comment mein batayiye: aapki favourite kahani kaunsi hai? 🙏",
          "Roz ek naya episode Shorts pe — subscribe @EpicBharatSaga", "",
          `${season.hashtags} #hindumythology #sanatandharma #epicbharatsaga`
        ].join("\n"),
        tags: ["sanatan dharma", ...season.tags, "hindu mythology", "puranic stories", "kahani", "epic bharat saga", ...season.outline.map((x) => x.toLowerCase())].slice(0, 30),
        caption: `${nice(season.name)} — poori kahani 🙏 Pehli kahani yahan, baaki sab YouTube pe!\n${season.hashtags} #reels`,
        teaser: { start: introSec, length: firstLen, banner: "Poori kahani YouTube pe", crop: SAGA_TEASER_CROP },
        language: "hi",
        categoryId: "27"
      };
    }
  },
} as const;

export function meta(channel: ChannelId, n: number) {
  return CHANNELS[channel].meta(n);
}

export function resolve(channel: ChannelId, n: number) {
  return CHANNELS[channel].resolve(n);
}
