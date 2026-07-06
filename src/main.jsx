import React, { useRef } from 'react';
import { createRoot } from 'react-dom/client';
import ClickSpark from './ClickSpark';
import SplitText from './SplitText';
import './styles.css';

const navItems = [
  { label: '关于我', href: '#about' },
  { label: '作品集', href: '#works' },
  { label: '拍摄风格', href: '#style' },
  { label: '联系方式', href: '#contact' }
];

function RevealPortrait() {
  const frameRef = useRef(null);
  const normalRef = useRef(null);

  const setMask = (x, y) => {
    const normal = normalRef.current;
    if (!normal) return;

    const mask = `radial-gradient(circle at ${x}px ${y}px, transparent 0, transparent 88px, rgba(0,0,0,0.18) 122px, rgba(0,0,0,0.72) 178px, #000 238px)`;
    normal.style.webkitMaskImage = mask;
    normal.style.maskImage = mask;
  };

  const moveMask = (event) => {
    const frame = frameRef.current;
    if (!frame) return;

    const rect = frame.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    frame.classList.add('is-revealing');
    frame.style.setProperty('--mx', `${x}px`);
    frame.style.setProperty('--my', `${y}px`);
    setMask(x, y);
  };

  const hideMask = () => {
    const frame = frameRef.current;
    const normal = normalRef.current;
    if (!frame) return;

    frame.classList.remove('is-revealing');
    if (normal) {
      normal.style.webkitMaskImage = '';
      normal.style.maskImage = '';
    }
  };

  return (
    <figure
      className="reveal-portrait"
      ref={frameRef}
      onMouseMove={moveMask}
      onMouseEnter={moveMask}
      onMouseLeave={hideMask}
    >
      <img className="portrait-cartoon" src="/assets/about-cartoon.png" alt="卡通风格人像" />
      <img ref={normalRef} className="portrait-normal" src="/assets/about-real.png" alt="真实人像摄影作品" />
      <figcaption>
        <span>Hover Reveal</span>
        <strong>真实照片 / 卡通风格</strong>
      </figcaption>
    </figure>
  );
}

function PortfolioSection() {
  return (
    <section className="portfolio section" id="works">
      <div className="section-inner portfolio-stories">
        <div className="portfolio-intro">
          <p className="eyebrow">Selected Stories</p>
          <SplitText
            tag="h2"
            text="作品集"
            className="about-title"
            delay={90}
            duration={0.8}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 34, rotateX: -36 }}
            to={{ opacity: 1, y: 0, rotateX: 0 }}
            threshold={0.2}
            rootMargin="-80px"
            textAlign="left"
          />
          <p>两组代表性人像企划：一组柔和典雅，一组青春张扬。图片均保留原色，突出真实光线与人物情绪。</p>
        </div>

        <article className="series series-hanbok" aria-label="韩服拍摄系列">
          <div className="series-brand">
            <span>DiDi Space</span>
            <span>Hanbok Story</span>
          </div>
          <div className="series-copy">
            <p className="eyebrow">Series 01</p>
            <h3>Hanbok Reverie</h3>
            <p>
              韩服拍摄系列以温柔色彩、传统衣袂与现代人像构图为线索，保留服饰纹理与人物神态之间的细腻呼吸。
            </p>
            <a href="#works" className="discover-badge" aria-label="查看韩服拍摄系列">Discover</a>
          </div>
          <figure className="hanbok-img hanbok-img-a">
            <img src="/assets/articles/style1/1.jpg" alt="韩服拍摄系列作品 1" />
          </figure>
          <figure className="hanbok-img hanbok-img-b">
            <img src="/assets/articles/style1/2.jpg" alt="韩服拍摄系列作品 2" />
          </figure>
          <figure className="hanbok-img hanbok-img-c">
            <img src="/assets/articles/style1/3.jpg" alt="韩服拍摄系列作品 3" />
          </figure>
          <div className="series-social">
            <span>Portrait</span>
            <span>Editorial</span>
          </div>
        </article>

        <article className="series series-graduation" aria-label="毕业照系列">
          <div className="graduation-nav">
            <span>Youth Portrait</span>
            <span>Graduation Season</span>
          </div>
          <figure className="graduation-img graduation-img-a">
            <img src="/assets/articles/style2/1.jpg" alt="毕业照系列作品 1" />
          </figure>
          <div className="graduation-copy">
            <a href="#works" className="discover-badge" aria-label="查看毕业照系列">Discover</a>
            <h3>Graduation Glow</h3>
            <p>
              毕业照系列主打青春张扬：明亮、自由、带一点不服输的锋芒。镜头记录告别校园之前最鲜活的自己。
            </p>
            <div className="series-pager">
              <span>Next</span>
              <span>Previous</span>
            </div>
          </div>
          <figure className="graduation-img graduation-img-b">
            <img src="/assets/articles/style2/2.jpg" alt="毕业照系列作品 2" />
          </figure>
          <div className="vertical-links">
            <span>Balance</span>
            <span>Instagram</span>
          </div>
        </article>
      </div>
    </section>
  );
}

function App() {
  return (
    <ClickSpark sparkColor="#eb7524" sparkSize={12} sparkRadius={24} sparkCount={8} duration={420}>
      <main>
        <header className="site-nav">
          <a className="brand" href="#top">DiDi's space</a>
          <nav aria-label="主导航">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>
        </header>

        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">Portrait Photographer</p>
            <h1>DiDi's space</h1>
            <p>高端人像摄影 / 个人形象 / 情绪肖像 / 视觉叙事</p>
            <a className="outline-button" href="#contact">预约拍摄</a>
          </div>

          <div className="hero-portrait" aria-label="人像摄影首屏">
            <img src="/assets/about-real.png" alt="DiDi 人像摄影作品" />
          </div>

          <div className="social-rail" aria-label="社交媒体">
            <span>IG</span>
            <span>RED</span>
            <span>WE</span>
            <span>IN</span>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-inner about-layout">
            <RevealPortrait />
            <div className="about-text">
              <p className="eyebrow">About Me</p>
              <SplitText
                tag="h2"
                text="关于我"
                className="about-title"
                delay={90}
                duration={0.8}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 34, rotateX: -36 }}
                to={{ opacity: 1, y: 0, rotateX: 0 }}
                threshold={0.2}
                rootMargin="-80px"
                textAlign="left"
              />
              <p>
                我是一名人像摄影师，喜欢捕捉自然光下真实、轻盈、带有情绪温度的人物状态。镜头里的画面既保留生活感，也带一点童话般的明亮想象。
              </p>
              <p>
                这一组互动效果使用两张照片叠加：底层是卡通风格，上层是真实照片。鼠标移动到照片上时，只有指针周围的一圈会露出下方的卡通版本。
              </p>
            </div>
          </div>
        </section>

        <PortfolioSection />

        <section className="style section" id="style">
          <div className="section-inner style-layout">
            <p className="eyebrow">Visual Direction</p>
            <h2>高端、克制、真实，保留人物本身的明亮气质。</h2>
            <div className="style-list">
              <span>Color Portrait</span>
              <span>Natural Light</span>
              <span>Soft Emotion</span>
              <span>Personal Branding</span>
            </div>
          </div>
        </section>

        <footer className="contact section" id="contact">
          <div className="section-inner contact-layout">
            <div>
              <p className="eyebrow">Contact</p>
              <h2>预约你的下一组人像。</h2>
            </div>
            <div className="contact-links">
              <a href="tel:+8613800000000">电话：+86 138 0000 0000</a>
              <a href="mailto:hello@didis.space">邮箱：hello@didis.space</a>
            </div>
          </div>
        </footer>
      </main>
    </ClickSpark>
  );
}

createRoot(document.getElementById('root')).render(<App />);
