/**
 * Café Series — Quiet Channel Home
 * Design philosophy: a musician's YouTube destination where the visitor's life stays central and music remains atmospheric.
 */
import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronRight,
  Headphones,
  Menu,
  Play,
  Plus,
  Sparkles,
  X,
} from "lucide-react";

const channelUrl = "https://www.youtube.com/@Runa-Girl8215";
const allLinksUrl = "https://www.soundon.global/bio/runa-girl8215";
const featuredVideoUrl = "https://www.youtube.com/watch?v=hBQNnOqcTGc";
const tiktokSoundUrl = "https://www.tiktok.com/music/cafe-7415813060487104513";

const assets = {
  logo: "https://cafeseries-dq9x3ugk.manus.space/manus-storage/logo-runa_8c2d9899.png",
  hero: "https://cafeseries-dq9x3ugk.manus.space/manus-storage/hero-midnight-cafe_4051c966.png",
  cafe: "https://cafeseries-dq9x3ugk.manus.space/manus-storage/cover-cafe_81487fbc.png",
  city: "https://cafeseries-dq9x3ugk.manus.space/manus-storage/cover-city_d5237913.png",
  portrait: "https://cafeseries-dq9x3ugk.manus.space/manus-storage/about-portrait_a17ff236.png",
  reading: "https://cafeseries-dq9x3ugk.manus.space/manus-storage/cafe-series-reading-window_1b3034da.png",
  creator: "https://cafeseries-dq9x3ugk.manus.space/manus-storage/cafe-series-creator-table_c9e364dc.png",
  travel: "https://cafeseries-dq9x3ugk.manus.space/manus-storage/cafe-series-travel-notebook_ab938a81.png",
  windowMark: "https://cafeseries-dq9x3ugk.manus.space/manus-storage/cafe-series-window-mark_57293c1f.png",
  subscribe: "https://cafeseries-dq9x3ugk.manus.space/manus-storage/cafe-series-subscribe-cta-ambient_f72041c5.jpg",
};

const latestVideos = [
  {
    title: "café — the BGM already moving through TikTok",
    label: "Café Series · 59K+ TikTok uses",
    description: "A warm, gentle café layer already used in more than 59,000 TikTok videos—made for the moments your work or room should lead.",
    image: assets.cafe,
    duration: "TikTok favorite",
    url: featuredVideoUrl,
  },
  {
    title: "BGM for reading, making, and thinking",
    label: "Café Series · Reading",
    description: "An unhurried café atmosphere for pages, notes, and a clear mind.",
    image: assets.reading,
    duration: "Reading BGM",
    url: channelUrl,
  },
  {
    title: "A gentle companion for deep work",
    label: "Café Series · Work",
    description: "Keep the room calm while the task, conversation, or idea stays in focus.",
    image: assets.travel,
    duration: "Work BGM",
    url: channelUrl,
  },
];

const listeningPaths = [
  {
    index: "01",
    title: "Focus\nat the table",
    copy: "Café BGM that gives your desk, notes, and next task a little more room.",
    image: assets.cafe,
    url: featuredVideoUrl,
  },
  {
    index: "02",
    title: "Pages\nand pauses",
    copy: "Soft atmosphere for reading sessions, slow mornings, and late-night reflection.",
    image: assets.reading,
    url: channelUrl,
  },
  {
    index: "03",
    title: "The room\nstays yours",
    copy: "Background music built to support a voiceover, a conversation, or a quiet space.",
    image: assets.creator,
    url: channelUrl,
  },
];

const useCases = [
  { number: "01", title: "Cooking & recipes", copy: "Let the sound sit behind the sizzle, the steps, and your voiceover." },
  { number: "02", title: "Slow living & vlogs", copy: "A calm layer for rituals, routines, and beautifully ordinary days." },
  { number: "03", title: "Reading, study & work", copy: "Light enough to leave the mind clear and the room your own." },
  { number: "04", title: "Travel & creative work", copy: "Give the frame atmosphere while keeping your perspective in focus." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [litScenes, setLitScenes] = useState<string[]>([]);
  const closeMenu = () => setMenuOpen(false);
  const isLampLit = (scene: string) => litScenes.includes(scene);

  useEffect(() => {
    const scenes = document.querySelectorAll<HTMLElement>("[data-lamp-scene]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const scene = entry.target.getAttribute("data-lamp-scene");
          if (scene) setLitScenes((current) => current.includes(scene) ? current : [...current, scene]);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.32 },
    );
    scenes.forEach((scene) => observer.observe(scene));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="channel-shell">
      <div className="channel-noise" aria-hidden="true" />

      <header className="channel-header">
        <a href="#home" className="channel-brand" onClick={closeMenu}>
          <img src={assets.windowMark} alt="Café Series" className="channel-mark" />
          <span className="channel-brand-title">Café Series<small>by Runa-Girl8215</small></span>
        </a>

        <nav className="channel-nav" aria-label="Primary navigation">
          <a href="#home">Home</a>
          <a href="#videos">Videos</a>
          <a href="#playlists">Playlists</a>
          <a href="#about">About</a>
        </nav>

          <a href={channelUrl} target="_blank" rel="noreferrer" className="subscribe-button"><Play size={15} fill="currentColor" /> Visit Café Series</a>
        <button className="channel-menu-button" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((current) => !current)}>{menuOpen ? <X size={20} /> : <Menu size={21} />}</button>

        {menuOpen && (
          <div className="channel-mobile-menu">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#videos" onClick={closeMenu}>Videos</a>
            <a href="#playlists" onClick={closeMenu}>Playlists</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href={channelUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>Visit Café Series <ArrowUpRight size={15} /></a>
          </div>
        )}
      </header>

      <main id="home">
        <section className={`channel-banner lamp-scene lamp-scene-hero ${isLampLit("hero") ? "is-lamp-lit" : ""}`} data-lamp-scene="hero" aria-labelledby="channel-title">
          <img src={assets.hero} alt="A midnight café window looking out onto city lights" className="channel-banner-image" />
          <div className="channel-banner-overlay" aria-hidden="true" />
          <span className="lamp-shade" aria-hidden="true" />
          <span className="lamp-glow" aria-hidden="true" />
          <div className="runa-hero-logo" aria-label="Runa-Girl8215">
            <span className="runa-logo-accent"><Sparkles size={15} strokeWidth={1.9} /> artist signature</span>
            <span className="runa-logo-word">Runa-Girl<em>8215</em></span>
            <span className="runa-logo-caption">music for quiet city nights</span>
          </div>
          <div className="channel-banner-copy">
            <div className="channel-eyebrow"><span /> FieldRise Music · TikTok-loved Café BGM</div>
            <p className="channel-promise">A café sound already shaping 59K+ TikTok moments.</p>
            <h1 id="channel-title">Café BGM for the way<br />you <em>focus and create.</em></h1>
            <p>Start with <em>cafe</em>, a Café Series track used in more than 59,000 TikTok videos. FieldRise makes background music that brings warmth to reading, work, cooking, and quiet creative time—without taking the moment over.</p>
            <div className="channel-banner-actions">
              <a href={featuredVideoUrl} target="_blank" rel="noreferrer" className="watch-button"><Play size={15} fill="currentColor" /> Play “cafe” on YouTube</a>
              <a href={tiktokSoundUrl} target="_blank" rel="noreferrer" className="text-action">Hear it on TikTok <ArrowUpRight size={17} /></a>
            </div>
          </div>
          <div className="channel-side-rule"><span>Your moment leads.</span><span>Café Series holds the atmosphere.</span></div>
        </section>

        <section className="channel-intro-strip" aria-label="Café Series brand promise">
          <div><img src={assets.windowMark} alt="" /><span>59K+ TikTok moments. One quiet sound.</span></div>
          <p><strong>Your work and your story stay in front.</strong> Café Series shapes the room around them.</p>
          <a href={tiktokSoundUrl} target="_blank" rel="noreferrer">Explore “cafe” on TikTok <ArrowUpRight size={15} /></a>
        </section>

        <section id="videos" className={`featured-section lamp-scene lamp-scene-featured ${isLampLit("featured") ? "is-lamp-lit" : ""}`} data-lamp-scene="featured" aria-labelledby="featured-title">
          <div className="section-eyebrow"><span /> Now playing</div>
          <div className="featured-video">
            <a href={featuredVideoUrl} target="_blank" rel="noreferrer" className="featured-thumbnail" aria-label="Play the signature Café Series track on YouTube">
              <img src={assets.cafe} alt="Artwork for café, the signature Café Series track" />
              <span className="lamp-shade" aria-hidden="true" />
              <span className="lamp-glow" aria-hidden="true" />
              <span className="feature-play"><Play size={20} fill="currentColor" /></span>
              <span className="thumbnail-tag">59K+ TikTok uses</span>
            </a>
            <div className="featured-video-copy">
              <div className="feature-meta"><span>cafe</span><span>59K+ TikTok uses · 3:43</span></div>
              <h2 id="featured-title">The café sound<br /><em>people already use.</em></h2>
              <p>More than 59,000 TikTok videos have used <em>cafe</em> to hold an atmosphere around their own story. Begin here for a warm, gentle BGM layer when the work, words, or people in the room should remain central.</p>
              <div className="feature-points"><span>59K+ TikTok uses</span><span>Warm piano</span><span>Room for focus</span></div>
              <a href={featuredVideoUrl} target="_blank" rel="noreferrer" className="watch-button watch-button-dark"><Headphones size={16} /> Play café on YouTube</a>
            </div>
          </div>
        </section>

        <section className={`latest-section lamp-scene lamp-scene-latest ${isLampLit("latest") ? "is-lamp-lit" : ""}`} data-lamp-scene="latest" aria-labelledby="latest-title">
          <div className="section-title-row">
            <div><div className="section-eyebrow section-eyebrow-light"><span /> Café Series on YouTube</div><h2 id="latest-title">BGM for the things<br />that stay <em>in focus.</em></h2></div>
            <a href={channelUrl} target="_blank" rel="noreferrer" className="outline-link">Explore the Café Series channel <ArrowUpRight size={16} /></a>
          </div>
          <div className="latest-video-grid">
            {latestVideos.map((video, index) => (
              <a key={video.title} href={video.url} target="_blank" rel="noreferrer" className={`latest-video-card ${index === 0 ? "latest-video-feature" : ""}`}>
                <div className="latest-video-image"><img src={video.image} alt="" /><span className="lamp-shade" aria-hidden="true" /><span className="lamp-glow" aria-hidden="true" /><span className="latest-duration">{video.duration}</span><span className="latest-play"><Play size={14} fill="currentColor" /></span></div>
                <div className="latest-video-text"><small>{video.label}</small><h3>{video.title}</h3><p>{video.description}</p>{index === 0 && <span className="latest-editorial-note">For the moments when the scene should lead.</span>}<span className="latest-watch">Listen on YouTube <ArrowUpRight size={15} /></span></div>
              </a>
            ))}
          </div>
        </section>

        <section className={`use-case-section lamp-scene lamp-scene-use-case ${isLampLit("use-case") ? "is-lamp-lit" : ""}`} data-lamp-scene="use-case" aria-labelledby="use-case-title">
          <div className="use-case-image-wrap"><img src={assets.creator} alt="A creator's recipe table with notes, a microphone, and coffee" /><span className="lamp-shade" aria-hidden="true" /><span className="lamp-glow" aria-hidden="true" /><div className="use-case-image-caption">Your content is the main event.</div></div>
          <div className="use-case-copy">
            <div className="section-eyebrow"><span /> Your scene, your BGM</div>
            <h2 id="use-case-title">Choose BGM for<br />the <em>moment.</em></h2>
            <p>Café Series is made for the quieter job of music: adding warmth and continuity while letting the task, the voice, and the people remain unmistakably yours.</p>
            <div className="use-case-list">
              {useCases.map((item) => <div key={item.number}><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div><ChevronRight size={18} /></div>)}
            </div>
          </div>
        </section>

        <section id="playlists" className={`playlist-section lamp-scene lamp-scene-playlists ${isLampLit("playlists") ? "is-lamp-lit" : ""}`} data-lamp-scene="playlists" aria-labelledby="playlist-title">
          <div className="section-title-row section-title-row-light"><div><div className="section-eyebrow section-eyebrow-light"><span /> One BGM series, many moments</div><h2 id="playlist-title">Find Café BGM that<br />fits the <em>room.</em></h2></div><a href={channelUrl} target="_blank" rel="noreferrer" className="outline-link outline-link-light">Open Café Series on YouTube <ArrowUpRight size={16} /></a></div>
          <div className="playlist-grid">
            {listeningPaths.map((path) => (
              <a href={path.url} target="_blank" rel="noreferrer" className="playlist-card" key={path.index}>
                <img src={path.image} alt="" />
                <div className="playlist-overlay" />
                <span className="lamp-shade" aria-hidden="true" />
                <span className="lamp-glow" aria-hidden="true" />
                <span className="playlist-index">{path.index}</span>
                <div className="playlist-copy"><small>Café Series BGM</small><h3>{path.title.split("\n").map((part) => <span key={part}>{part}</span>)}</h3><p>{path.copy}</p></div>
                <span className="playlist-arrow"><ArrowUpRight size={17} /></span>
              </a>
            ))}
          </div>
        </section>

        <section id="about" className={`channel-about lamp-scene lamp-scene-about ${isLampLit("about") ? "is-lamp-lit" : ""}`} data-lamp-scene="about" aria-labelledby="about-title">
          <div className="about-image-block"><img src={assets.portrait} alt="Portrait of Runa-Girl8215 by a warm café window" /><span className="lamp-shade" aria-hidden="true" /><span className="lamp-glow" aria-hidden="true" /><p>from the midnight café,<br />with love.</p></div>
          <div className="channel-about-copy"><div className="section-eyebrow"><span /> About Café Series</div><h2 id="about-title">The music holds the room.<br /><em>You make it yours.</em></h2><p>Café Series is FieldRise’s BGM-focused music line, created for the everyday moments that need atmosphere rather than attention: cooking, reading, working, travelling, and simply being present.</p><p>Created by Runa-Girl8215, each Café Series track is designed to live alongside the sounds, stories, and details that are already there. It is music with a clear supporting role—so your world remains the main event.</p><blockquote>“Your world is the story. Our music is the atmosphere.”</blockquote><a href={allLinksUrl} target="_blank" rel="noreferrer" className="text-action text-action-dark">Explore all listening links <ArrowUpRight size={16} /></a></div>
        </section>

        <section className={`subscribe-section lamp-scene lamp-scene-subscribe ${isLampLit("subscribe") ? "is-lamp-lit" : ""}`} data-lamp-scene="subscribe" aria-labelledby="subscribe-title">
          <img src={assets.subscribe} alt="A warmly lit night café with city lights beyond the window" />
          <div className="subscribe-overlay" />
          <span className="lamp-shade" aria-hidden="true" />
          <span className="lamp-glow" aria-hidden="true" />
          <div className="subscribe-copy"><img src={assets.windowMark} alt="" /><div className="section-eyebrow section-eyebrow-light"><span /> Café Series on YouTube</div><h2 id="subscribe-title">Keep the room<br /><em>your own.</em></h2><p>Subscribe for new Café Series BGM made for focus, reading, slow living, and the work you want to make your own.</p><a href={channelUrl} target="_blank" rel="noreferrer" className="watch-button"><Play size={16} fill="currentColor" /> Subscribe for Café BGM</a></div>
        </section>
      </main>

      <footer className="channel-footer"><div className="footer-brand-line"><a href="#home"><img src={assets.windowMark} alt="" /><span>Café Series<small>FieldRise Music · by Runa-Girl8215</small></span></a><span>Quiet BGM for a world that stays yours.</span></div><div className="footer-bottom-line"><span>© 2026 FieldRise / Runa-Girl8215. All rights reserved.</span><a href={channelUrl} target="_blank" rel="noreferrer">YouTube</a><a href="https://open.spotify.com/artist/3S8skoY2GBoYaXmxsAT4iH" target="_blank" rel="noreferrer">Spotify</a><a href="https://www.tiktok.com/@runa_girl8215" target="_blank" rel="noreferrer">TikTok</a></div></footer>
    </div>
  );
}
