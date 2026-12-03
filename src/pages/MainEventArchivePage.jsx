import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { eventSchedule } from '../data/event';
import { mainEventCover, mainEventOpeningMovie, mainEventTalkPlaylist } from '../data/mainEventArchive';
import { mainEventSpeakers } from '../data/mainEventSpeakers';
import { organizers } from '../data/organizers';
import MainEventReport, { EventPamphlets } from '../components/MainEventReport';
import './MainEventArchive.css';

const chapters = [
  ['event-introduction', 'Introduction', { ja: '開催年・テーマ、このアーカイブの紹介と代表写真', en: 'Event year, theme, introduction to the archive, and cover photo' }],
  ['event-overview', 'Overview', { ja: '開催概要、オープニングムービー、当日のタイムテーブル、配布パンフレット', en: 'Event details, opening movie, timetable, and the event pamphlet' }],
  ['event-speakers', 'Speakers & Talks', { ja: '公開された公式プレイリスト、登壇者7名のプロフィールと講演タイトル・使用言語・トーク紹介', en: 'The official talk playlist, seven speaker profiles, talk titles, languages, and introductions' }],
  ['event-gallery', 'Gallery', { ja: '登壇中のステージ、客席、会場のロゴなど当日の写真', en: 'Photographs of talks, the audience, and the TEDx letters' }],
  ['event-team', 'Team', { ja: '2026年の運営メンバーと担当、ご協力いただいた皆さまへのリンク', en: 'The 2026 organizing team, their roles, and acknowledgements' }],
];

const MainEventArchivePage = () => {
  const { language } = useLanguage();
  const ja = language === 'ja';
  const facts = ja ? [
    ['開催日', '2026年10月31日（土）'], ['時間', '開場 13:30／開催 14:00〜18:00'], ['会場', '早稲田大学高等学院 講堂'],
    ['参加対象', '高等学院・中学部の生徒及びその保護者、高等学院OB'], ['参加費', '無料'],
    ['プログラム', '7名のトーク、ワークショップ・交流会'], ['言語', '日本語・英語'],
  ] : [
    ['Date', 'October 31, 2026'], ['Time', 'Doors open 1:30 PM / Event 2:00–6:00 PM'], ['Venue', 'Waseda University Senior High School Auditorium'],
    ['Audience', 'Senior High and Junior High students, their parents or guardians, and Senior High alumni'], ['Admission', 'Free'],
    ['Program', 'Seven talks, workshop and networking'], ['Languages', 'Japanese and English'],
  ];
  return (
    <main id="main-content" tabIndex={-1} className="main-event-page">
      <header id="event-introduction" className="main-event-introduction container">
        <div>
          <Link className="main-event-back" to="/archives">← Event Archives</Link>
          <p className="main-event-eyebrow" lang="en">2026 / TEDxWUSHS Youth</p>
          <h1 lang="en">TEDx WUSHS Youth<br />2026 MAIN EVENT</h1>
          <p>{ja ? '2026年10月31日、早稲田大学高等学院 講堂で開催した「Breakshot」。当日の写真、配布パンフレット、登壇者とプログラムをまとめたイベントアーカイブです。' : 'An event archive of “Breakshot,” held at Waseda University Senior High School Auditorium on October 31, 2026, featuring photographs, the event pamphlet, speakers, and program.'}</p>
        </div>
        <figure>
          <img src={mainEventCover.src} width={mainEventCover.width} height={mainEventCover.height} alt={mainEventCover.caption[language]} decoding="async" />
          <figcaption><strong lang="en">Breakshot</strong><span lang="en">October 31, 2026 · Waseda University Senior High School</span></figcaption>
        </figure>
      </header>

      <nav className="main-event-toc container" aria-labelledby="event-contents-title">
        <h2 id="event-contents-title">{ja ? '目次' : 'Contents'}</h2>
        <ol start="0">{chapters.map(([id, title, description], index) => (
          <li key={id}><a href={`#${id}`}><span aria-hidden="true">0{index}</span><span className="main-event-toc__text"><strong lang="en">{title}</strong><small>{description[language]}</small></span></a></li>
        ))}</ol>
      </nav>

      <section id="event-overview" className="main-event-chapter container" aria-labelledby="event-overview-title">
        <span id="event-report" className="main-event-anchor" />
        <p className="main-event-eyebrow" lang="en">01 / The event</p>
        <h2 id="event-overview-title" lang="en">Overview</h2>
        <p className="main-event-lead">{ja ? '早稲田大学高等学院の生徒が企画・運営したTEDxイベントです。さまざまな経験を持つ登壇者が「Breakshot」をテーマにアイデアを共有しました。ご来場いただいた皆さま、登壇者の皆さま、開催にご協力いただいたすべての方々に感謝申し上げます。' : 'An independently organized TEDx event led by students of Waseda University Senior High School. Speakers with diverse experiences shared ideas around “Breakshot.” Our sincere thanks to everyone who attended, spoke, and helped make the event possible.'}</p>
        <dl className="main-event-facts">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <section className="main-event-movie" aria-labelledby="event-opening-movie-title">
          <h3 id="event-opening-movie-title">{ja ? 'オープニングムービー' : 'Opening Movie'}</h3>
          <p>{ja ? '当日のオープニングムービーをご覧いただけます。' : 'Watch the opening movie from the event.'}</p>
          <iframe
            src={mainEventOpeningMovie.embedUrl}
            title={ja ? 'TEDxWUSHS Youth 2026 オープニングムービー' : 'TEDxWUSHS Youth 2026 Opening Movie'}
            loading="lazy"
            allow="encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <a href={mainEventOpeningMovie.url} target="_blank" rel="noopener noreferrer">{ja ? 'YouTubeで見る（別タブ）' : 'Watch on YouTube (new tab)'} ↗</a>
        </section>
        <details id="event-schedule" className="main-event-schedule">
          <summary>{ja ? '当日のタイムテーブルを見る' : 'View the event timetable'}</summary>
          <p>{ja ? '当日のプログラムとして案内したタイムテーブルです。' : 'The timetable published for the event.'}</p>
          <ol>{eventSchedule.map(item => <li key={item.time}><time>{item.time}</time><div><strong lang="en">{item.event}</strong><p>{item.description[language]}</p></div></li>)}</ol>
        </details>
        <EventPamphlets />
      </section>

      <section id="event-speakers" className="main-event-chapter container" aria-labelledby="event-speakers-title">
        <span id="event-talks" className="main-event-anchor" />
        <p className="main-event-eyebrow" lang="en">02 / Seven speakers, seven perspectives</p>
        <h2 id="event-speakers-title" lang="en">Speakers &amp; Talks</h2>
        <p className="main-event-lead">{ja ? '当日のプログラム順に、7名の登壇者のプロフィールと、それぞれのトークをご紹介します。' : 'Meet the seven speakers and explore their talks, in program order.'}</p>
        <aside className="main-event-talks-notice" aria-labelledby="event-talks-release-title">
          <h3 id="event-talks-release-title">{ja ? 'トーク動画が全世界に公開されました' : 'Our talks are now available worldwide'}</h3>
          <p>{ja ? 'TEDxWUSHS Youth 2026「Breakshot」の公式プレイリストがYouTubeで公開されました。公開をお待ちいただいた皆さま、ありがとうございます。当日会場で生まれたアイデアを、ぜひ動画でもご覧いただき、身近な方にもお届けください。今後の活動も公式SNSでお知らせします。' : 'The official playlist for TEDxWUSHS Youth 2026 “Breakshot” is now available on YouTube. Thank you for waiting. Watch the ideas shared on stage and share them with others. Follow our official social media channels for future updates.'}</p>
          <div>
            <a href={mainEventTalkPlaylist.url} target="_blank" rel="noopener noreferrer">{ja ? 'YouTubeで公式プレイリストを見る（別タブ）' : 'Watch the official playlist on YouTube (new tab)'} ↗</a>
            <a href="https://www.instagram.com/tedxwushs/" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
            <a href="https://x.com/TEDxWUSHS" target="_blank" rel="noopener noreferrer">X ↗</a>
          </div>
        </aside>
        <div className="main-event-speakers">{mainEventSpeakers.map((speaker, index) => (
          <article id={`talk-${speaker.id}`} key={speaker.id}>
            <img src={speaker.poster} width="864" height="1080" alt={ja ? `${speaker.name.ja}の登壇者紹介ビジュアル（日本語）` : `Original Japanese speaker introduction poster for ${speaker.name.en}`} loading="lazy" decoding="async" />
            <div>
              <p className="main-event-eyebrow" lang="en">Speaker 0{index + 1}</p>
              <h3>{speaker.name[language]}</h3>
              <p className="main-event-role">{speaker.role[language]}</p>
              <p>{speaker.shortBio[language]}</p>
              <Link to={`/speakers#speaker-${speaker.id}`}>{ja ? 'プロフィールの詳細' : 'Full profile'} →</Link>
              <div className="main-event-speaker-talk">
                <p className="main-event-eyebrow">{speaker.talk.language[language]}</p>
                <h4>{speaker.talk.title[language]}</h4>
                <p>{speaker.talk.description[language]}</p>
                <div className="main-event-movie main-event-talk-video">
                  <iframe
                    src={speaker.talkEmbedUrl}
                    title={`${speaker.name[language]} — ${speaker.talk.title[language]}`}
                    loading="lazy"
                    allow="encrypted-media; picture-in-picture; fullscreen"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <a href={speaker.talkVideoUrl} target="_blank" rel="noopener noreferrer" aria-label={ja ? `${speaker.name.ja}さんのトークをYouTubeで見る（別タブ）` : `Watch ${speaker.name.en}’s talk on YouTube (new tab)`}>{ja ? 'YouTubeでトークを見る（別タブ）' : 'Watch the talk on YouTube (new tab)'} ↗</a>
              </div>
            </div>
          </article>
        ))}</div>
      </section>

      <MainEventReport />

      <section id="event-team" className="main-event-chapter container" aria-labelledby="event-team-title">
        <p className="main-event-eyebrow" lang="en">04 / Behind the scenes</p>
        <h2 id="event-team-title" lang="en">Team</h2>
        <p className="main-event-lead">{ja ? 'TEDxWUSHS Youth 2026を企画・運営したチームメンバーです。' : 'The team who planned and organized TEDxWUSHS Youth 2026.'}</p>
        <ul className="main-event-team">{organizers.map(member => <li key={member.id}><h3 lang="en">{member.name}</h3><p>{member.grade[language]}</p><p>{member.role[language]}</p></li>)}</ul>
        <div className="main-event-footer-links"><Link to="/team">{ja ? '2026年チームの紹介' : 'Meet the 2026 team'} →</Link><Link to="/acknowledgements">{ja ? '謝礼・ご協力いただいた皆さま' : 'Acknowledgements'} →</Link><Link to="/archives">← Event Archives</Link></div>
      </section>
    </main>
  );
};
export default MainEventArchivePage;
