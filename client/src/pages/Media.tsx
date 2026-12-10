import { type ReactNode } from "react";
import { Instagram, Youtube } from "lucide-react";
import { Entry } from "@/components/Plain";
import PianoYoutubeSection from "@/components/PianoYoutubeSection";
import { testimonials } from "@/data/ugc";

// UILG reels, by likes, highest to lowest (counted December 2026).
export const reels = [
  {
    id: "DeZSn4Vh-_J",
    url: "https://www.instagram.com/reel/DeZSn4Vh-_J/?utm_source=ig_web_copy_link&psln=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "DcgRUvQSEbB",
    url: "https://www.instagram.com/reel/DcgRUvQSEbB/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
  },
  {
    id: "Dchs8SPAWYk",
    url: "https://www.instagram.com/reel/Dchs8SPAWYk/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
  },
  {
    id: "DcqkfinBthc",
    url: "https://www.instagram.com/reel/DcqkfinBthc/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
  },
  {
    id: "Dc2MyW4RB6h",
    url: "https://www.instagram.com/reel/Dc2MyW4RB6h/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==",
  },
  {
    id: "Dfn7zmrBicn",
    url: "https://www.instagram.com/reel/Dfn7zmrBicn/?utm_source=ig_web_copy_link&mdxt=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "Dbj1NcLhYH8",
    url: "https://www.instagram.com/reel/Dbj1NcLhYH8/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=",
  },
  {
    id: "De-oKrrhH8o",
    url: "https://www.instagram.com/reel/De-oKrrhH8o/?utm_source=ig_web_copy_link&rpxt=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "DZXbULchiiD",
    url: "https://www.instagram.com/reel/DZXbULchiiD/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==",
  },
  {
    id: "DbGJgFChmai",
    url: "https://www.instagram.com/reel/DbGJgFChmai/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DcUFRSko7IL",
    type: "p",
    url: "https://www.instagram.com/p/DcUFRSko7IL/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
  },
  {
    id: "Def10GyAtYE",
    url: "https://www.instagram.com/reel/Def10GyAtYE/?utm_source=ig_web_copy_link&mdxt=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "De9VyXyhq8f",
    url: "https://www.instagram.com/reel/De9VyXyhq8f/?utm_source=ig_web_copy_link&dlrf=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "DZC6SRaOH0W",
    url: "https://www.instagram.com/reel/DZC6SRaOH0W/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DaIWYh2hM1F",
    url: "https://www.instagram.com/reel/DaIWYh2hM1F/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "De0Zck1xtqO",
    url: "https://www.instagram.com/reel/De0Zck1xtqO/?utm_source=ig_web_copy_link&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "DbZmPq_AdI9",
    url: "https://www.instagram.com/reel/DbZmPq_AdI9/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "Dau-RKNB_9s",
    url: "https://www.instagram.com/reel/Dau-RKNB_9s/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DcQ0eRfBICZ",
    url: "https://www.instagram.com/reel/DcQ0eRfBICZ/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==&igsi=NTc4MTIwNjQ2YQ==",
  },
  {
    id: "DdDF5URAhYj",
    url: "https://www.instagram.com/reel/DdDF5URAhYj/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==",
  },
  {
    id: "DenqzG-gmQa",
    url: "https://www.instagram.com/reel/DenqzG-gmQa/?utm_source=ig_web_copy_link&obrf=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "Da2so9xSr5O",
    url: "https://www.instagram.com/reel/Da2so9xSr5O/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DcUvX0PgyCb",
    url: "https://www.instagram.com/reel/DcUvX0PgyCb/?utm_source=ig_web_copy_link",
  },
  {
    id: "DdFm2kkBylZ",
    url: "https://www.instagram.com/reel/DdFm2kkBylZ/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==",
  },
  {
    id: "DaQEytkhsxW",
    url: "https://www.instagram.com/reel/DaQEytkhsxW/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "Df2GJh-BvQs",
    url: "https://www.instagram.com/reel/Df2GJh-BvQs/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  },
  {
    id: "DcyS3siBeeb",
    url: "https://www.instagram.com/reel/DcyS3siBeeb/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
  },
  {
    id: "Dd30Q13hMaX",
    url: "https://www.instagram.com/reel/Dd30Q13hMaX/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==",
  },
  {
    id: "DcpaltrADSZ",
    url: "https://www.instagram.com/reel/DcpaltrADSZ/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
  },
  {
    id: "DdY6xhqh50t",
    url: "https://www.instagram.com/reel/DdY6xhqh50t/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==",
  },
  {
    id: "DeJ109ohQV2",
    url: "https://www.instagram.com/reel/DeJ109ohQV2/?utm_source=ig_web_copy_link&rpxt=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "DgC-EQ6h0_M",
    url: "https://www.instagram.com/reel/DgC-EQ6h0_M/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  },
  {
    id: "DafhgE1hDsn",
    url: "https://www.instagram.com/reel/DafhgE1hDsn/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DdoXh2Vh0nN",
    url: "https://www.instagram.com/reel/DdoXh2Vh0nN/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==",
  },
  {
    id: "De2-hCexGTd",
    url: "https://www.instagram.com/reel/De2-hCexGTd/?utm_source=ig_web_copy_link&cplk=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "DcNG_wfAMX5",
    url: "https://www.instagram.com/reel/DcNG_wfAMX5/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==&igsi=MzRlODBiNWFlZA==",
  },
  {
    id: "Dewdw_EB2Lf",
    url: "https://www.instagram.com/reel/Dewdw_EB2Lf/?utm_source=ig_web_copy_link&xtok=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "Dcm4J3LgF9J",
    url: "https://www.instagram.com/reel/Dcm4J3LgF9J/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
  },
  {
    id: "DaAoBpth0zw",
    url: "https://www.instagram.com/reel/DaAoBpth0zw/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DgpmE_5hOnS",
    url: "https://www.instagram.com/reel/DgpmE_5hOnS/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA==",
  },
  {
    id: "Dc-CZkVAO5Q",
    url: "https://www.instagram.com/reel/Dc-CZkVAO5Q/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==",
  },
  {
    id: "DbN330BBsOM",
    url: "https://www.instagram.com/reel/DbN330BBsOM/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "Db156qsA-BG",
    url: "https://www.instagram.com/reel/Db156qsA-BG/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DdMCyn_hqMQ",
    url: "https://www.instagram.com/reel/DdMCyn_hqMQ/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==",
  },
  {
    id: "DZpc0pdhI6-",
    url: "https://www.instagram.com/reel/DZpc0pdhI6-/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DanP36-BMzC",
    url: "https://www.instagram.com/reel/DanP36-BMzC/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DdF0HmjAeo6",
    url: "https://www.instagram.com/reel/DdF0HmjAeo6/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==",
  },
  {
    id: "Da-bC1XhVZo",
    url: "https://www.instagram.com/reel/Da-bC1XhVZo/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DdgpIabBQ1v",
    url: "https://www.instagram.com/reel/DdgpIabBQ1v/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==",
  },
  {
    id: "DZhuaYohTYX",
    url: "https://www.instagram.com/reel/DZhuaYohTYX/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DaXzNHZh09g",
    url: "https://www.instagram.com/reel/DaXzNHZh09g/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "Db9pgYMAhDu",
    url: "https://www.instagram.com/reel/Db9pgYMAhDu/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==",
  },
  {
    id: "DcYi7kmBmhO",
    url: "https://www.instagram.com/reel/DcYi7kmBmhO/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
  },
  {
    id: "DbnnxHrBoDm",
    url: "https://www.instagram.com/reel/DbnnxHrBoDm/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DbwvpOuAO5k",
    url: "https://www.instagram.com/reel/DbwvpOuAO5k/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DcJGLHzhvzG",
    url: "https://www.instagram.com/reel/DcJGLHzhvzG/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==&igsi=MzRlODBiNWFlZA==",
  },
  {
    id: "DcfCktygNij",
    url: "https://www.instagram.com/reel/DcfCktygNij/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
  },
  {
    id: "Deovbs_BMdW",
    url: "https://www.instagram.com/reel/Deovbs_BMdW/?utm_source=ig_web_copy_link&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "DbVmPGshtMJ",
    url: "https://www.instagram.com/reel/DbVmPGshtMJ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DfcPSv_heGD",
    url: "https://www.instagram.com/reel/DfcPSv_heGD/?utm_source=ig_web_copy_link&cplk=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "DZydoCkhFAB",
    url: "https://www.instagram.com/reel/DZydoCkhFAB/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "Dc8l_4ahiLF",
    url: "https://www.instagram.com/reel/Dc8l_4ahiLF/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==",
  },
  {
    id: "DZ45p9tBWSY",
    url: "https://www.instagram.com/reel/DZ45p9tBWSY/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DeqKErhAWpR",
    url: "https://www.instagram.com/reel/DeqKErhAWpR/?utm_source=ig_web_copy_link&exln=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "DcBXvfVyHjY",
    url: "https://www.instagram.com/reel/DcBXvfVyHjY/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==&igsi=MzRlODBiNWFlZA==",
  },
  {
    id: "De5pFuMxgEH",
    url: "https://www.instagram.com/reel/De5pFuMxgEH/?utm_source=ig_web_copy_link&vrfl=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "DcPo0YbR3nf",
    url: "https://www.instagram.com/reel/DcPo0YbR3nf/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==&igsi=NTc4MTIwNjQ2YQ==",
  },
  {
    id: "DbdUlxJhWOM",
    url: "https://www.instagram.com/reel/DbdUlxJhWOM/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DcxKbo9gVvx",
    url: "https://www.instagram.com/reel/DcxKbo9gVvx/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
  },
  {
    id: "DdwF-9RhfXm",
    url: "https://www.instagram.com/reel/DdwF-9RhfXm/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==",
  },
  {
    id: "DcZ5OxCgqWk",
    url: "https://www.instagram.com/reel/DcZ5OxCgqWk/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==",
  },
  {
    id: "Db5pWilhBR6",
    url: "https://www.instagram.com/reel/Db5pWilhBR6/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DfR8GaShGDs",
    url: "https://www.instagram.com/reel/DfR8GaShGDs/?utm_source=ig_web_copy_link&obrf=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "DfHpAQkBDRg",
    url: "https://www.instagram.com/reel/DfHpAQkBDRg/?utm_source=ig_web_copy_link&psln=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==",
  },
  {
    id: "DbuKy60A-57",
    url: "https://www.instagram.com/reel/DbuKy60A-57/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  },
  {
    id: "DgNRVZAhyO1",
    url: "https://www.instagram.com/reel/DgNRVZAhyO1/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  },
  {
    id: "DcAMlX_gaZc",
    url: "https://www.instagram.com/reel/DcAMlX_gaZc/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==&igsi=MzRlODBiNWFlZA==",
  },
];

export const reelEmbedUrl = (reel: { id: string; type?: string }) =>
  `https://www.instagram.com/${reel.type ?? "reel"}/${reel.id}/embed/`;

// Spotify episode IDs, from open.spotify.com/episode/<id>. Listed oldest first.
export const podcastEpisodes = [
  { id: "55CLVCwAoeL6yx3Bk3SX8E", title: "Leading the First O-Week at Chao College" },
  { id: "5v4E16Gh9doVUpaLUGAFsI", title: "You Don't Have to Be Loud to Be a Leader" },
  { id: "4mkVmlvFkatenaTB2PV74r", title: "From O-Week to Venture Capital: Lessons in Leadership at Rice University" },
  { id: "19ShQZhidfR6x2PD86HRRE", title: "Leading with Purpose: Building Community and Taking Chances at Rice University with Aliq" },
  { id: "3Zns9GKg0YWFeIgmm0L0hW", title: "Leadership, Lessons, and Learning to Avoid Burnout at Rice" },
  { id: "5wcRk3yNw1OJ5sy0jJlOY9", title: "Leadership Starts with Putting People First with Rice University O-Week Coordinator Prasanna" },
  { id: "7E90Oe6GYGeCuCiP8Yat1z", title: "From Rice Researcher to Postdoc Leader: Finding Your Voice with Ritika" },
];

export const episodeEmbedUrl = (episode: { id: string }) => `https://open.spotify.com/embed/episode/${episode.id}`;
export const episodeUrl = (episode: { id: string }) => `https://open.spotify.com/episode/${episode.id}`;

// Instagram's own profile embed (instagram.com/lana_yaps/embed/) crashes in their script and renders
// blank, so this is a hand-built card instead. Update the numbers here when they change.
const instagramProfile = {
  username: "lana_yaps",
  name: "Lana Yepifanova",
  stats: [
    { value: "14", label: "posts" },
    { value: "22K", label: "followers" },
    { value: "334", label: "following" },
  ],
};

function InstagramProfile() {
  const { username, name, stats } = instagramProfile;
  const profileUrl = `https://www.instagram.com/${username}/`;

  return (
    <div className="relative flex h-[320px] w-[288px] flex-col items-center border border-gray-400 bg-white text-center font-sans text-black">
      <img src="/images/profile-banner.jpg" alt="" className="h-[96px] w-full object-cover" />
      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`@${username} on Instagram`}
        className="absolute right-3 top-3 rounded-md bg-white p-1"
      >
        {/* Instagram's brand gradient, bottom-left to top-right, used as the icon's stroke. */}
        <svg width="0" height="0" className="absolute" aria-hidden>
          <linearGradient id="instagram-gradient" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#feda75" />
            <stop offset="0.25" stopColor="#fa7e1e" />
            <stop offset="0.5" stopColor="#d62976" />
            <stop offset="0.75" stopColor="#962fbf" />
            <stop offset="1" stopColor="#4f5bd5" />
          </linearGradient>
        </svg>
        <Instagram className="h-6 w-6" stroke="url(#instagram-gradient)" aria-hidden />
      </a>
      <img
        src="/images/instagram-avatar.png"
        alt={`${name} on Instagram`}
        className="-mt-[46px] h-[92px] w-[92px] rounded-full border-4 border-white object-cover"
      />
      <div className="flex w-full flex-1 flex-col items-center px-4 pb-4">
        <div className="mt-3 text-lg font-bold leading-tight">{name}</div>
        <div className="text-sm text-gray-600">@{username}</div>
        <div className="mt-4 flex w-full justify-around">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-base font-bold leading-tight">{stat.value}</div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto block w-full rounded-lg bg-[#0095f6] py-2 text-sm font-semibold !text-white !no-underline"
        >
          View profile
        </a>
      </div>
    </div>
  );
}

// Hand-built to the same 288x320 as the Instagram card. Update the numbers here when they change.
const youtubeProfile = {
  handle: "lana_yaps",
  name: "Lana Yepifanova",
  stats: [
    { value: "1.32K", label: "subscribers" },
    { value: "Aug 2025", label: "joined" },
  ],
};

function YoutubeProfile() {
  const { handle, name, stats } = youtubeProfile;
  const channelUrl = `https://www.youtube.com/@${handle}`;

  return (
    <div className="relative flex h-[320px] w-[288px] flex-col items-center border border-gray-400 bg-white text-center font-sans text-black">
      <img src="/images/profile-banner.jpg" alt="" className="h-[96px] w-full object-cover" />
      <a
        href={channelUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`@${handle} on YouTube`}
        className="absolute right-3 top-3 rounded-md bg-white p-1"
      >
        <Youtube className="h-6 w-6 text-[#ff0000]" aria-hidden />
      </a>
      <img
        src="/images/youtube-avatar.jpg"
        alt={`${name} on YouTube`}
        className="-mt-[46px] h-[92px] w-[92px] rounded-full border-4 border-white object-cover"
      />
      <div className="flex w-full flex-1 flex-col items-center px-4 pb-4">
        <div className="mt-3 text-lg font-bold leading-tight">{name}</div>
        <div className="text-sm text-gray-600">@{handle}</div>
        <div className="mt-4 flex w-full justify-around">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-base font-bold leading-tight">{stat.value}</div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
        <a
          href={channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto block w-full rounded-lg bg-[#ff0000] py-2 text-sm font-semibold !text-white !no-underline"
        >
          View channel
        </a>
      </div>
    </div>
  );
}

// Hand-built to the same 288x320 as the Instagram and YouTube cards. Update the numbers here when they change.
const tiktokProfile = {
  username: "lana_yaps",
  name: "Lana Yepifanova",
  stats: [
    { value: "13", label: "following" },
    { value: "364", label: "followers" },
    { value: "8,826", label: "likes" },
  ],
};

function TikTokProfile() {
  const { username, name, stats } = tiktokProfile;
  const profileUrl = `https://www.tiktok.com/@${username}`;

  return (
    <div className="relative flex h-[320px] w-[288px] flex-col items-center border border-gray-400 bg-white text-center font-sans text-black">
      <img src="/images/profile-banner.jpg" alt="" className="h-[96px] w-full object-cover" />
      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`@${username} on TikTok`}
        className="absolute right-3 top-3 rounded-md bg-white p-1"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
          <path
            fill="#25f4ee"
            transform="translate(-0.8 0.8)"
            d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.4a2.9 2.9 0 1 1-2-2.8V9.1a6.3 6.3 0 1 0 5.4 6.2V8.9a8.2 8.2 0 0 0 4.8 1.5V7a4.8 4.8 0 0 1-1-.3z"
          />
          <path
            fill="#fe2c55"
            transform="translate(0.8 -0.8)"
            d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.4a2.9 2.9 0 1 1-2-2.8V9.1a6.3 6.3 0 1 0 5.4 6.2V8.9a8.2 8.2 0 0 0 4.8 1.5V7a4.8 4.8 0 0 1-1-.3z"
          />
          <path
            fill="#000"
            d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.4a2.9 2.9 0 1 1-2-2.8V9.1a6.3 6.3 0 1 0 5.4 6.2V8.9a8.2 8.2 0 0 0 4.8 1.5V7a4.8 4.8 0 0 1-1-.3z"
          />
        </svg>
      </a>
      <img
        src="/images/instagram-avatar.png"
        alt={`${name} on TikTok`}
        className="-mt-[46px] h-[92px] w-[92px] rounded-full border-4 border-white object-cover"
      />
      <div className="flex w-full flex-1 flex-col items-center px-4 pb-4">
        <div className="mt-3 text-lg font-bold leading-tight">{name}</div>
        <div className="text-sm text-gray-600">@{username}</div>
        <div className="mt-4 flex w-full justify-around">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-base font-bold leading-tight">{stat.value}</div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto block w-full rounded-lg bg-[#fe2c55] py-2 text-sm font-semibold !text-white !no-underline"
        >
          Follow
        </a>
      </div>
    </div>
  );
}

// Hand-built to the same 288x320 as the other profile cards. Update the numbers here when they change.
const xProfile = {
  handle: "lana_yaps",
  name: "Lana Yepifanova",
  stats: [
    { value: "5", label: "posts" },
    { value: "263", label: "followers" },
    { value: "179", label: "following" },
  ],
};

function XProfile() {
  const { handle, name, stats } = xProfile;
  const profileUrl = `https://x.com/${handle}`;

  return (
    <div className="relative flex h-[320px] w-[288px] flex-col items-center border border-gray-400 bg-white text-center font-sans text-black">
      <img src="/images/profile-banner.jpg" alt="" className="h-[96px] w-full object-cover" />
      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`@${handle} on X`}
        className="absolute right-3 top-3 rounded-md bg-white p-1"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
          <path
            fill="#000"
            d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
          />
        </svg>
      </a>
      <img
        src="/images/instagram-avatar.png"
        alt={`${name} on X`}
        className="-mt-[46px] h-[92px] w-[92px] rounded-full border-4 border-white object-cover"
      />
      <div className="flex w-full flex-1 flex-col items-center px-4 pb-4">
        <div className="mt-3 text-lg font-bold leading-tight">{name}</div>
        <div className="text-sm text-gray-600">@{handle}</div>
        <div className="mt-4 flex w-full justify-around">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-base font-bold leading-tight">{stat.value}</div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto block w-full rounded-lg bg-black py-2 text-sm font-semibold !text-white !no-underline"
        >
          Follow
        </a>
      </div>
    </div>
  );
}

// Underlined word in a paragraph that opens the Popout with the matching id. Popouts are native
// <dialog>s, so Esc closes them; they sit outside the paragraph because <p> can't hold a <dialog>.
function PopoutLink({ target, children }: { target: string; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={() => (document.getElementById(target) as HTMLDialogElement | null)?.showModal()}
      className="underline underline-offset-2 hover:text-[#555555]"
    >
      {children}
    </button>
  );
}

function Popout({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <dialog
      id={id}
      aria-label={title}
      // A click on the dimmed backdrop lands on the <dialog> itself, so close it.
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      className="m-auto max-h-[85vh] w-[min(90vw,48rem)] border border-gray-400 bg-white p-0 text-black backdrop:bg-black/40"
    >
      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <h4 className="text-[18px] font-bold leading-tight">{title}</h4>
          <form method="dialog">
            <button aria-label="Close" className="text-2xl leading-none hover:text-[#555555]">
              ×
            </button>
          </form>
        </div>
        {children}
      </div>
    </dialog>
  );
}

// Reel IDs: the startup sale first, then by likes, highest to lowest (counted December 2026).
const instagramReels = [
  "DRdc6SXD8Sr",
  "DT_RnS5gcZP",
  "DcG-wgjIGLG",
  "DcEMm31IPjM",
  "DgeM1qqByGo",
  "DgVeUgFhinV",
  "DcW9vDoIDUB",
  "Dcr-LGDBLTo",
  "Dgiah9MB11j",
  "DcnEIpgsMON",
  "DcCmZeDoh_T",
  "Dc83ZgatGgJ",
  "DgGhVY4BMIu",
];

// One sideways-scrolling row: the four profile cards in a 2x2 block, then the Instagram reels.
function ProfileGallery() {
  return (
    <div className="plain-row items-start gap-4" role="group" aria-label="Profiles and Instagram reels">
      {/* Two by two, scaled to the reels' 600px: 2 × 320 + 16 gap = 656. */}
      <div className="grid grid-cols-2 gap-4" style={{ zoom: 600 / 656 }}>
        <InstagramProfile />
        <YoutubeProfile />
        <TikTokProfile />
        <XProfile />
      </div>
      {instagramReels.map((id, index) => (
        <div key={id} className="video-frame video-frame-full">
          <iframe
            src={`https://www.instagram.com/reel/${id}/embed/`}
            title={`Instagram reel ${index + 1}`}
            allowFullScreen
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}

// Episode players for the Leading Owls Podcast entry.
export function PodcastEpisodes() {
  // Episodes side by side in one sideways-scrolling row.
  return (
    <div className="plain-row">
      {podcastEpisodes.map((episode) => (
        <iframe
          key={episode.id}
          src={episodeEmbedUrl(episode)}
          title={episode.title}
          className="h-[152px] w-[min(85vw,480px)] rounded-xl"
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        >
          <a href={episodeUrl(episode)} target="_blank" rel="noopener noreferrer">
            Listen to {episode.title}
          </a>
        </iframe>
      ))}
    </div>
  );
}

export default function MediaSection() {
  return (
    <div className="space-y-10">
      <Entry title="Personal Branding" role="Marketing, Brand & Video">
        <p>
          As @lana_yaps, I make short videos on chips, data centers, GPU prices and the capital behind them,
          translating the AI buildout between Wall Street and the founders and builders creating it. Here are my{" "}
          <PopoutLink target="demographics">demographics</PopoutLink> and{" "}
          <PopoutLink target="testimonials">testimonials</PopoutLink>.
        </p>
        <ul className="list-disc pl-6">
          <li>
            <b>Video:</b> Write, host and edit explainers that turn dense subjects like GPU pricing and data center financing
            into short clips, with captions and framing native to Reels, Shorts, TikTok, X and LinkedIn, and pull quotes
            flagged for follow-ups.
          </li>
          <li>
            <b>Brand partnerships:</b> Run sponsored campaigns from idea to delivery for companies including Manus AI, Kalshi,
            Moonshot AI, Runable and Genspark, with script revisions, retakes and turnarounds as fast as 6 hours.
          </li>
          <li>
            <b>Design and AI:</b> Make social graphics, slide visuals and campaign assets, using AI image, video and audio tools
            with precise prompts, iterating until the output is ready to publish and testing new tools as they come out.
          </li>
          <li>
            <b>Operations:</b> Run the content calendar across platforms and campaigns, keep project files and asset libraries
            organized for easy handoff, and proofread names, figures and brand consistency before anything goes out.
          </li>
          <li>
            <b>Growth:</b> Track what performs, keep what works and test the next idea, building to 22K Instagram followers
            with an audience that is 92% US-based.
          </li>
        </ul>
        <div className="mt-4">
          <ProfileGallery />
        </div>
        <Popout id="demographics" title="Demographics">
          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
            <figure className="m-0 space-y-1">
              <figcaption>
                <b>Instagram</b>
              </figcaption>
              <img
                src="/images/instagram-audience-country.png"
                alt="Instagram audience by country: United States 92.0%, Canada 2.1%, United Kingdom 1.3%, Germany 1.2%, Australia 1.1%"
                className="w-full border border-gray-400"
                loading="lazy"
              />
            </figure>
            <figure className="m-0 space-y-1">
              <figcaption>
                <b>TikTok</b>
              </figcaption>
              <img
                src="/images/tiktok-audience-location.png"
                alt="TikTok audience by location: United States 86.0%, United Kingdom 5.8%, Germany 3.4%, Netherlands 1.9%, France 1.6%, Canada 1.5%"
                className="w-full border border-gray-400"
                loading="lazy"
              />
            </figure>
          </div>
        </Popout>
        <Popout id="testimonials" title="Testimonials">
          <div className="space-y-6">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.author} className="m-0 border-l-2 border-gray-400 pl-4">
                <p>“{testimonial.quote}”</p>
                <footer className="pt-1 text-[15px] text-gray-600">
                  — {testimonial.author}, <i>{testimonial.company}</i>
                </footer>
              </blockquote>
            ))}
          </div>
        </Popout>
      </Entry>

      <Entry title="Ultimate Ivy League Guide" role="Content Creator">
        <p>
          <a href="https://www.ultimateivyleagueguide.com" target="_blank" rel="noopener noreferrer">
            Ultimate Ivy League Guide
          </a>{" "}
          is a college admissions coaching company featured in Forbes, Business Insider and Yahoo. I create its short-form
          video.
        </p>
        <ul className="list-disc pl-6">
          <li>
            <b>The business:</b> Founder Elise Pham, a first-generation applicant admitted to Harvard, started it as a free social
            media page and turned it into a company in 2024. Coaches now teach her Narrative Method to students from middle
            school through college transfer.
          </li>
          <li>
            <b>How content supports it:</b> The company grew out of social media, and short video is still how students and families
            meet it: each reel gives useful advice for free, builds trust and points toward its guides, essay reviews and
            strategy calls.
          </li>
          <li>
            <b>Content:</b> Turn broad, stressful topics like essays, campus life and applying to selective schools into short reels
            with one clear takeaway each.
          </li>
          <li>
            <b>Production:</b> Script, film, edit and caption each video, from the opening hook that stops the scroll to the final
            cut.
          </li>
          <li>
            <b>Brand:</b> Present the company on camera in a voice that fits its mentorship focus, speaking to students as someone
            who has recently been through the process.
          </li>
          <li>
            <b>Publishing:</b> Deliver a steady stream of platform-ready videos for Instagram, with dozens shown below.
          </li>
        </ul>
        <div className="plain-row mt-4">
          {reels.map((reel) => (
            <div key={reel.id} className="video-frame video-frame-full">
              <iframe
                src={reelEmbedUrl(reel)}
                title={`Instagram reel ${reel.id}`}
                allowFullScreen
                loading="lazy"
              >
                <a href={reel.url} target="_blank" rel="noopener noreferrer">
                  View this reel on Instagram
                </a>
              </iframe>
            </div>
          ))}
        </div>
      </Entry>

      <Entry title="Leading Owls Podcast" role="Podcast Host">
        <p>
          I host the leadership podcast of the{" "}
          <a href="https://doerr.rice.edu" target="_blank" rel="noopener noreferrer">
            Doerr Institute for New Leaders
          </a>{" "}
          at Rice University, with new episodes on Tuesdays on Spotify, Apple Podcasts, YouTube and Amazon Music.
        </p>
        <ul className="list-disc pl-6">
          <li>
            <b>The institute:</b> Established in 2015 with a gift from alumni Ann and John Doerr, it develops Rice students as leaders
            through coaching, training and evidence-based programs that are open to every student.
          </li>
          <li>
            <b>How content supports it:</b> The show turns that mission into stories students can use. Hearing peers describe their
            wins and setbacks makes leadership feel attainable, especially for those who do not yet see themselves as
            leaders, and introduces them to the institute.
          </li>
          <li>
            <b>Hosting:</b> Lead long-form conversations with students, faculty, alumni and professionals about how they learned to
            lead, keeping each one focused and natural.
          </li>
          <li>
            <b>Preparation:</b> Research each guest’s background and shape the questions and flow of the episode around the story
            only they can tell.
          </li>
          <li>
            <b>Storytelling:</b> Draw out specific lessons, from leading a first O-Week and avoiding burnout to finding your voice
            without being loud and moving into venture capital.
          </li>
          <li>
            <b>Collaboration:</b> Represent the Doerr Institute, coordinating with guests and putting people at ease before and
            during recording.
          </li>
        </ul>
        <div className="mt-4">
          <PodcastEpisodes />
        </div>
      </Entry>

      <PianoYoutubeSection />
    </div>
  );
}
