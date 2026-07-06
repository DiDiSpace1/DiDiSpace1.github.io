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

const featuredWorks = [
  {
    title: 'Editorial Portrait',
    type: '高端人像',
    src: '/assets/about-real.png',
    className: 'work-large'
  },
  {
    title: 'Character Study',
    type: '创意肖像',
    src: '/assets/about-cartoon.png',
    className: 'work-float'
  },
  {
    title: 'Soft Light Portrait',
    type: '自然光人像',
    src: '/assets/about-real.png',
    className: 'work-wide'
  }
];

function WorkMedia({ item }) {
  if (item.src.endsWith('.mp4')) {
    return (
      <video autoPlay muted loop playsInline poster="/assets/about-real.png">
        <source src={item.src} type="video/mp4" />
      </video>
    );
  }

  return <img src={item.src} alt={item.title} />;
}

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

        <section className="portfolio section" id="works">
          <div className="section-inner portfolio-layout">
            <div className="portfolio-copy">
              <p className="eyebrow">Selected Works</p>
              <h2>作品集</h2>
              <p>
                首页只展示三组代表作品，用动态错落的方式呈现人物气质、色彩与影像变化。完整作品集页面将作为下一步扩展。
              </p>
              <div className="filters" aria-label="作品分类">
                <span>全部</span>
                <span>商业肖像</span>
                <span>情绪写真</span>
                <span>创意影像</span>
              </div>
              <a className="more-button" href="#works" aria-disabled="true">查看更多作品</a>
            </div>

            <div className="dynamic-works" aria-label="精选作品动态布局">
              {featuredWorks.map((item, index) => (
                <article className={`dynamic-card ${item.className}`} key={item.title}>
                  <WorkMedia item={item} />
                  <div className="work-caption">
                    <span>0{index + 1}</span>
                    <strong>{item.title}</strong>
                    <em>{item.type}</em>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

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
