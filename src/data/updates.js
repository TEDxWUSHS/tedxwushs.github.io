import gakuinsaiImage from '../assets/updates/gakuinsai.png';


const pastUpdates = [
  {
    id: 'all-speaker-talk-details-published',
    publishedAt: '2026-10-27',
    category: 'Speakers',
    href: '/speakers',
    copy: {
      ja: {
        title: '全スピーカーのトーク紹介を公開しました',
        summary: 'TEDxWUSHS Youth 2026に登壇する全7名について、トーク題名、使用言語、トーク紹介を公開しました。',
        action: 'トーク紹介を見る',
      },
      en: {
        title: 'Talk details published for all speakers',
        summary: 'Talk titles, presentation languages, and talk introductions are now available for all seven TEDxWUSHS Youth 2026 speakers.',
        action: 'View talk details',
      },
    },
  },
  {
    id: 'youtube-live-stream-announced',
    publishedAt: '2026-10-26',
    category: 'Live',
    href: 'https://www.youtube.com/live/gkV3lfWCSIE',
    external: true,
    copy: {
      ja: {
        title: 'ライブ配信のリンクができました',
        summary: '10月31日（土）開催のTEDxWUSHS Youth 2026をYouTubeでライブ配信します。会場外からもリアルタイムでご覧いただけます。',
        action: 'ライブ配信ページを開く',
      },
      en: {
        title: 'Live stream link now available',
        summary: 'TEDxWUSHS Youth 2026 will be streamed live on YouTube on Saturday, October 31. You can watch the event live from outside the venue.',
        action: 'Open the live stream',
      },
    },
  },
  {
    id: 'audience-registration-deadline-extended',
    publishedAt: '2026-10-25',
    category: 'Registration',
    featured: true,
    href: '/join-us/audience',
    external: true,
    copy: {
      ja: {
        title: '参加申込み締切を10月29日まで延長しました',
        summary: 'TEDxWUSHS Youth 2026の参加申込み締切を、2026年10月29日（木）まで延長しました。参加をご希望の方は、申込フォームからお申し込みください。',
        action: '参加を申し込む',
      },
      en: {
        title: 'Registration deadline extended to October 29',
        summary: 'The audience registration deadline for TEDxWUSHS Youth 2026 has been extended to Thursday, October 29, 2026. Please apply using the registration form.',
        action: 'Apply to attend',
      },
    },
  },
  {
    id: 'alumni-added-to-audience-eligibility',
    publishedAt: '2026-10-24',
    category: 'Registration',
    featured: true,
    href: '/join-us/audience',
    external: true,
    copy: {
      ja: {
        title: 'OBも参加申込みの対象となりました',
        summary: 'TEDxWUSHS Youth 2026の参加対象に、早稲田大学高等学院のOBを追加しました。高等学院・高等学院中学部の生徒及びその保護者に加え、OBの皆さまもお申し込みいただけます。',
        action: '参加を申し込む',
      },
      en: {
        title: 'Audience eligibility now includes alumni',
        summary: 'Alumni of Waseda University Senior High School are now eligible to attend TEDxWUSHS Youth 2026, alongside Senior High School and Junior High School students and their parents or guardians.',
        action: 'Apply to attend',
      },
    },
  },
  {
    id: 'audience-eligibility-expanded',
    publishedAt: '2026-10-18',
    category: 'Registration',
    featured: true,
    href: '/join-us/audience',
    external: true,
    copy: {
      ja: {
        title: '中学部の生徒・保護者もお申し込みいただけます',
        summary: 'TEDx WUSHS Youth 2026の参加対象は、高等学院の生徒およびその保護者に加え、高等学院中学部の生徒およびその保護者もお申し込みいただけます。以前までの文章は分かりにくい案内となっていましたことをお詫び申し上げます。',
        action: '参加を申し込む',
      },
      en: {
        title: 'Audience eligibility has expanded',
        summary: 'We apologize that our previous information did not clearly explain audience eligibility. Senior High School and Junior High School students, as well as their parents or guardians, may apply to attend TEDxWUSHS Youth 2026.',
        action: 'Apply to attend',
      },
    },
  },
  {
    id: 'school-fest-2026-feature',
    publishedAt: '2026-10-12',
    category: 'Feature',
    href: '/school-fest-2026',
    copy: {
      ja: {
        title: '学院祭英語ディベート特集を公開',
        summary: '学院祭で実施した3校との英語ディベートを、対戦記録、TED/TEDxの理念、オーディエンスを取り込んだ今回の工夫とともに紹介します。',
        action: '特集記事を読む',
      },
      en: {
        title: 'Gakuinsai English Debate feature',
        summary: 'Explore our three interschool debates through the match records, the ideas behind TED and TEDx, and the audience-inclusive format we developed.',
        action: 'Read the feature',
      },
    },
  },
  {
    id: 'waseda-shs-official-announcement',
    publishedAt: '2026-10-09',
    category: 'Announcement',
    href: 'https://www.waseda.jp/school/shs/news/2026/10/09/11248/',
    external: true,
    copy: {
      ja: {
        title: '高等学院公式サイトに開催案内が掲載されました',
        summary: '早稲田大学高等学院の公式サイトで、10月31日（土）開催のTEDxWUSHS Youth 2026「Breakshot」が紹介されました。',
        action: '高等学院の掲載記事を読む',
      },
      en: {
        title: 'Event announcement published by Waseda University Senior High School',
        summary: 'Waseda University Senior High School has published an official announcement for TEDxWUSHS Youth 2026 “Breakshot,” taking place on Saturday, October 31.',
        action: 'Read the official announcement',
      },
    },
  },
  {
    id: 'audience-registration-open',
    publishedAt: '2026-10-01',
    category: 'Registration',
    href: '/join-us/audience',
    external: true,
    copy: {
      ja: {
        title: 'オーディエンス募集を開始しました',
        summary: 'TEDxWUSHS Youth 2026のオーディエンス募集を開始しました。対象は早稲田大学高等学院の生徒及びその保護者と、高等学院中学部の生徒及びその保護者です。',
        action: '参加を申し込む',
      },
      en: {
        title: 'Audience registration is now open',
        summary: 'Audience registration for TEDxWUSHS Youth 2026 is open to Senior High School and Junior High School students, as well as their parents or guardians.',
        action: 'Apply to attend',
      },
    },
  },
  {
    id: 'gakuinsai-2026-program',
    publishedAt: '2026-09-30',
    category: 'Event',
    href: gakuinsaiImage,
    external: true,
    image: gakuinsaiImage,
    imageAlt: {
      ja: 'TEDxWUSHS Youth学院祭企画「English Debate」のポスター',
      en: 'Poster for the TEDxWUSHS Youth English Debate program at Gakuinsai 2026',
    },
    copy: {
      ja: {
        title: '学院祭で英語ディベート企画を実施します',
        summary: '10月10日（土）・11日（日）、学院祭のゼミ室2でTEDxWUSHS Youthの団体紹介を行います。頌栄女子学院高等学校・慶應義塾高等学校・早稲田大学本庄高等学院ESSと、社会奉仕・所得税・友情と恋愛を論題に英語で議論します。',
        action: 'ポスターを拡大して見る',
      },
      en: {
        title: 'English debates at Gakuinsai 2026',
        summary: 'On October 10 and 11 in Seminar Room 2, we will introduce TEDxWUSHS Youth and hold philosophical English debates with Shoei Girls’ Senior High School, Keio Senior High School, and Waseda University Honjo Senior High School ESS on community service, income tax, and friendship versus romantic relationships.',
        action: 'View the full poster',
      },
    },
  },
  {
    id: 'official-note-launched',
    publishedAt: '2026-09-30',
    category: 'note',
    href: 'https://note.com/tedx_wushs_youth/n/n01e4f29a9fca',
    external: true,
    copy: {
      ja: {
        title: '公式noteを更新しました',
        summary: '公式noteで「TEDxWUSHS Youth 公式note始めました！」を公開しました。今後、活動やイベントに関する情報を発信していきます。',
        action: 'noteの記事を読む',
      },
      en: {
        title: 'Official note updated',
        summary: 'We published “TEDxWUSHS Youth 公式note始めました！” and will share more updates about our activities and the event.',
        action: 'Read on note',
      },
    },
  },
  {
    id: 'full-speaker-lineup-announced',
    publishedAt: '2026-09-29',
    category: 'Speakers',
    href: '/speakers',
    copy: {
      ja: {
        title: '全登壇者のプロフィールを公開しました',
        summary: 'TEDxWUSHS Youth 2026に登壇する全7名のスピーカー情報を公開しました。',
        action: '全登壇者を見る',
      },
      en: {
        title: 'Full speaker lineup announced',
        summary: 'Profiles for all seven TEDxWUSHS Youth 2026 speakers are now available.',
        action: 'View the full lineup',
      },
    },
  },
  {
    id: 'speaker-information-update',
    publishedAt: '2026-09-27',
    category: 'Speakers',
    href: '/speakers',
    copy: {
      ja: {
        title: 'スピーカー情報を更新しました',
        summary: 'TEDxWUSHS Youth 2026に登壇するスピーカーのプロフィールと講演情報を更新しました。',
        action: 'スピーカー情報を見る',
      },
      en: {
        title: 'Speaker information updated',
        summary: 'We have updated the profiles and talk information for the TEDxWUSHS Youth 2026 speakers.',
        action: 'View speakers',
      },
    },
  },
];


export const siteUpdates = [
  {
    id: 'main-event-2026-talks-released', publishedAt: '2026-12-03', category: 'Talks', featured: true,
    href: '/archives/2026/main-event#event-talks',
    copy: {
      ja: { title: '2026メインイベントのトーク動画が世界に向けて公開されました', summary: 'TEDxWUSHS Youth 2026「Breakshot」の公式プレイリストがYouTubeで公開されました。お待ちいただいた皆さま、ありがとうございます。当日のアイデアを、ぜひ動画でもご覧ください。', action: 'トーク動画の公開案内を見る' },
      en: { title: 'Our 2026 main event talks are now available worldwide', summary: 'The official playlist for TEDxWUSHS Youth 2026 “Breakshot” is now available on YouTube. Thank you for your patience. Explore the ideas shared on stage through the talk videos.', action: 'Explore the talk release announcement' },
    },
  },
  {
    id: 'main-event-2026-photo-archive', publishedAt: '2026-11-03', category: 'Event Archives', featured: true,
    href: '/archives/2026/main-event',
    copy: {
      ja: { title: 'TEDx WUSHS Youth 2026を無事に開催しました', summary: 'ご参加・ご協力ありがとうございました。メインイベントの写真、オープニングムービー、登壇者とトーク、配布資料をイベントアーカイブでご覧いただけます。', action: 'メインイベントのアーカイブを見る' },
      en: { title: 'TEDx WUSHS Youth 2026 was successfully held', summary: 'Thank you for joining and supporting us. Explore photographs, the opening movie, speakers and talks, and the event pamphlet in our main event archive.', action: 'Explore the main event archive' },
    },
  },
  {
    id: 'event-2026-concluded', publishedAt: '2026-11-02', category: 'Event Archives',
    href: '/archives/2026/main-event',
    copy: {
      ja: { title: 'TEDxWUSHS Youth 2026は終了しました', summary: 'ご参加・ご協力ありがとうございました。メインイベント当日の報告は近日公開予定です。開催概要と当日のプログラムをアーカイブでご覧いただけます。', action: 'イベントアーカイブを見る' },
      en: { title: 'TEDxWUSHS Youth 2026 has concluded', summary: 'Thank you for joining and supporting us. Our main event report is coming soon. Event details and the program are available in the archive.', action: 'Explore the event archive' },
    },
  },
  ...pastUpdates.filter(update => update.category !== 'Registration' && update.category !== 'Live'),
];
