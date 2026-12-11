
import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../supabaseClient';
import {
  Monitor,
  ShoppingCart,
  Settings,
  ArrowRight,
  Sparkles,
  Code2,
  Layers,
  Globe2,
  Palette,
  Rocket,
  CheckCircle2,
  ChevronRight,
  Zap,
  Search,
  PenTool,
  Laptop,
  Wrench
} from 'lucide-react';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import '../style/Home.scss';

// ==========================================
// 1. HERO SLIDES
// ==========================================

const HERO_SLIDES = [
  {
    id: 1,
    eyebrow: 'YKINAS DIGITAL LABS',
    title: 'Beyond Digital.',
    highlight: 'Build Your Future.',
    desc: '비즈니스의 가능성을 디지털로 설계합니다. 기획부터 디자인, 개발과 배포까지 직접 완성하는 웹 솔루션.',
    features: ['WEB EXPERIENCE', 'DIGITAL COMMERCE', 'CUSTOM DEVELOPMENT'],
    bgImage:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=85&w=2400'
  },
  {
    id: 2,
    eyebrow: 'DESIGN MEETS TECHNOLOGY',
    title: 'Designed to Inspire.',
    highlight: 'Engineered to Perform.',
    desc: '감각적인 UI/UX와 탄탄한 프론트엔드 기술을 결합해 브랜드의 가치를 높이는 디지털 경험을 만듭니다.',
    features: ['UI / UX DESIGN', 'FRONTEND ENGINEERING', 'PERFORMANCE'],
    bgImage:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=85&w=2400'
  },
  {
    id: 3,
    eyebrow: 'COMMERCE WITHOUT LIMITS',
    title: 'Make Your Business',
    highlight: 'Go Further.',
    desc: '국내 커머스부터 글로벌 이커머스까지. 비즈니스 환경과 성장 단계에 맞는 최적의 플랫폼을 구축합니다.',
    features: ['CAFE24', 'WORDPRESS', 'SHOPIFY'],
    bgImage:
      'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&q=85&w=2400'
  }
];

// ==========================================
// 2. PLATFORM DATA
// ==========================================

const PLATFORMS = [
  {
    id: 'cafe24',
    number: '01',
    name: 'CAFE24',
    category: 'DOMESTIC E-COMMERCE',
    desc: '국내 쇼핑몰 구축과 커스텀 기능 개발. 브랜드에 맞는 쇼핑 경험과 운영 효율을 설계합니다.',
    tags: ['쇼핑몰 구축', '스킨 커스터마이징', '기능 개발'],
    icon: ShoppingCart
  },
  {
    id: 'wordpress',
    number: '02',
    name: 'WORDPRESS',
    category: 'WEBSITE & CONTENT',
    desc: '기업 홈페이지와 브랜드 웹사이트. 콘텐츠 관리와 검색엔진 최적화를 고려한 웹사이트를 제작합니다.',
    tags: ['기업 홈페이지', '반응형 웹', 'SEO'],
    icon: Globe2
  },
  {
    id: 'shopify',
    number: '03',
    name: 'SHOPIFY',
    category: 'GLOBAL COMMERCE',
    desc: '글로벌 시장을 위한 이커머스 구축. 테마 커스터마이징부터 브랜드 중심의 쇼핑 경험까지 구현합니다.',
    tags: ['글로벌 쇼핑몰', 'OS 2.0', '테마 개발'],
    icon: Layers
  }
];

// ==========================================
// 3. PORTFOLIO PREVIEW CARD
// ==========================================

const PreviewItem = ({ project, navigate }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showBtn, setShowBtn] = useState(false);
  const descriptionRef = useRef(null);

  useEffect(() => {
    const element = descriptionRef.current;

    if (!element) return;

    const checkOverflow = () => {
      setShowBtn(element.scrollHeight > element.clientHeight + 1);
    };

    checkOverflow();

    const observer = new ResizeObserver(checkOverflow);
    observer.observe(element);

    return () => observer.disconnect();
  }, [project.desc]);

  const projectTags = Array.isArray(project.tags)
    ? project.tags
    : project.tags
      ?.split(',')
      .map((tag) => tag.replace(/[\[\]" ]/g, ''));

  return (
    <article className="preview-card">
      <div
        className="item-image"
        onClick={() => navigate('/portfolio')}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            navigate('/portfolio');
          }
        }}
      >
        {project.img_url ? (
          <img
            src={project.img_url}
            alt={project.title || 'YKINAS portfolio'}
            loading="lazy"
          />
        ) : (
          <div className="image-placeholder">
            <Code2 size={40} />
          </div>
        )}

        <div className="image-overlay">
          <span>VIEW PROJECT</span>
          <ArrowRight size={22} />
        </div>
      </div>

      <div className="item-info">
        <span className="category">{project.category || 'PROJECT'}</span>

        <h3>{project.title}</h3>

        <div className={`desc-wrap ${isExpanded ? 'expanded' : ''}`}>
          <p className="desc-text" ref={descriptionRef}>
            {project.desc}
          </p>

          {(showBtn || isExpanded) && (
            <button
              type="button"
              className="btn-inline-more"
              onClick={() => setIsExpanded((prev) => !prev)}
            >
              {isExpanded ? '접기' : '더보기'}
            </button>
          )}
        </div>

        {projectTags?.length > 0 && (
          <div className="tags">
            {projectTags.map((tag, idx) => (
              <span key={`${project.id}-${idx}`}>{tag}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

// ==========================================
// 4. MAIN HOME COMPONENT
// ==========================================

function Home() {
  const navigate = useNavigate();

  const [previewProjects, setPreviewProjects] = useState([]);
  const [latestTemplate, setLatestTemplate] = useState(null);
  const [templateLoading, setTemplateLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchLatestProjects = async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true })
        .range(0, 1);

      if (!isMounted) return;

      if (!error && data) {
        setPreviewProjects(data);
      }
    };

    const fetchLatestTemplate = async () => {
      const { data, error } = await supabase
        .from('templates')
        .select('*')
        .neq('category', 'CORPORATE')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (!isMounted) return;

      if (!error && data) {
        setLatestTemplate(data);
      }

      setTemplateLoading(false);
    };

    fetchLatestProjects();
    fetchLatestTemplate();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleInquiry = () => {
    navigate('/contact');
  };

  return (
    <div className="home-container">

      {/* ======================================
          HERO SECTION
      ====================================== */}

      <header className="hero-slider-section">
        <div className="hero-background-glow" />

        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          speed={1100}
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          }}
          pagination={{ clickable: true }}
          loop
          className="hero-swiper"
        >
          {HERO_SLIDES.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div
                className="slide-bg"
                style={{ backgroundImage: `url("${slide.bgImage}")` }}
              />

              <div className="hero-overlay" />

              <div className="hero-content">
                <span className="hero-eyebrow">
                  <span className="eyebrow-line" />
                  {slide.eyebrow}
                </span>

                <h1>
                  {slide.title}
                  <br />
                  <span className="highlight">{slide.highlight}</span>
                </h1>

                <p className="hero-desc">{slide.desc}</p>

                <div className="hero-features">
                  {slide.features.map((feature) => (
                    <span key={feature}>{feature}</span>
                  ))}
                </div>

                <div className="hero-btns">
                  <Button
                    text="프로젝트 문의하기"
                    onClick={handleInquiry}
                  />

                  <button
                    type="button"
                    className="hero-link-btn"
                    onClick={() => navigate('/portfolio')}
                  >
                    포트폴리오 보기
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>

              <div className="hero-side-label">
                <span>YKINAS</span>
                <span>WEB & COMMERCE SOLUTIONS</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <div className="scroll-line">
            <span />
          </div>
        </div>

        <div className="hero-index">
          <span>01</span>
          <span className="index-divider" />
          <span>03</span>
        </div>
      </header>

      {/* ======================================
          INTRO SECTION
      ====================================== */}

      <section className="home-intro-section">
        <div className="section-inner intro-inner">
          <div className="intro-label">
            <span>ABOUT YKINAS</span>
            <span className="intro-line" />
          </div>

          <div className="intro-content">
            <h2>
              아이디어를 현실로,
              <br />
              <span className="highlight">디지털의 가능성을 완성합니다.</span>
            </h2>

            <p>
              17년 차 프론트엔드 개발 및 UI/UX 퍼블리싱 경험을 바탕으로
              기획부터 디자인, 개발, 배포와 유지보수까지 직접 수행합니다.
              기술과 디자인을 연결해 비즈니스에 필요한 실질적인 결과물을 만듭니다.
            </p>

            <div className="intro-stat-list">
              <div>
                <strong>17<span>+</span></strong>
                <small>YEARS EXPERIENCE</small>
              </div>
              <div>
                <strong>01</strong>
                <small>DIRECT PARTNER</small>
              </div>
              <div>
                <strong>END<span>-</span>TO<span>-</span>END</strong>
                <small>PROJECT EXECUTION</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================
          PLATFORM SECTION
      ====================================== */}

      <section className="platform-section">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">PLATFORMS & TECHNOLOGY</span>
              <h2>
                The Right Platform.
                <br />
                <span className="highlight">The Right Solution.</span>
              </h2>
            </div>

            <p>
              비즈니스의 목적과 운영 환경에 맞춰
              <br className="desktop-only" />
              최적의 웹 플랫폼을 선택하고 구축합니다.
            </p>
          </div>

          <div className="platform-grid">
            {PLATFORMS.map((platform) => {
              const Icon = platform.icon;

              return (
                <article className="platform-card" key={platform.id}>
                  <div className="platform-card-top">
                    <span className="platform-number">{platform.number}</span>
                    <Icon size={30} strokeWidth={1.4} />
                  </div>

                  <span className="platform-category">
                    {platform.category}
                  </span>

                  <h3>{platform.name}</h3>

                  <p>{platform.desc}</p>

                  <div className="platform-tags">
                    {platform.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="platform-bottom">
                    <span>EXPLORE SOLUTIONS</span>
                    <ArrowRight size={18} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================
          SERVICES SECTION
      ====================================== */}

      <section id="services" className="services-section">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">WHAT WE DO</span>
              <h2>
                From Concept
                <br />
                <span className="highlight">To Completion.</span>
              </h2>
            </div>

            <p>
              단순한 화면 제작을 넘어
              <br className="desktop-only" />
              실제 운영과 성장까지 고려합니다.
            </p>
          </div>

          <div className="service-grid">
            <article className="service-card">
              <div className="service-icon">
                <Monitor size={34} />
              </div>
              <span className="service-number">01 / WEB</span>
              <h3>홈페이지 제작</h3>
              <p>
                브랜드의 정체성과 비즈니스 목표를 반영한
                반응형 홈페이지를 제작합니다.
              </p>
              <ul>
                <li>기업 및 브랜드 홈페이지</li>
                <li>UI/UX 디자인 및 퍼블리싱</li>
                <li>반응형 웹사이트</li>
              </ul>
            </article>

            <article className="service-card">
              <div className="service-icon">
                <ShoppingCart size={34} />
              </div>
              <span className="service-number">02 / COMMERCE</span>
              <h3>쇼핑몰 구축</h3>
              <p>
                상품과 주문, 결제 및 운영 환경을 고려한
                안정적인 이커머스 플랫폼을 구축합니다.
              </p>
              <ul>
                <li>국내 및 글로벌 쇼핑몰</li>
                <li>커머스 UI/UX 커스터마이징</li>
                <li>기능 및 모듈 개발</li>
              </ul>
            </article>

            <article className="service-card">
              <div className="service-icon">
                <Wrench size={34} />
              </div>
              <span className="service-number">03 / MAINTENANCE</span>
              <h3>유지보수 & 관리</h3>
              <p>
                안정적인 사이트 운영을 위해
                오류 수정부터 기능 개선까지 지원합니다.
              </p>
              <ul>
                <li>오류 수정 및 기능 개선</li>
                <li>콘텐츠 및 디자인 변경</li>
                <li>운영 환경 관리</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* ======================================
          TEMPLATE HIGHLIGHT
      ====================================== */}

      <section className="home-template-highlight">
        <div className="section-inner">
          <div className="template-top-label">
            <span>YKINAS PREMIUM COLLECTION</span>
            <span>DESIGN / FUNCTION / PERFORMANCE</span>
          </div>

          <div className="section-header">
            <span className="section-eyebrow">PREMIUM SOLUTION</span>
            <h2>
              Template
              <span className="highlight"> Line-up.</span>
            </h2>
            <p>
              완성도 높은 디자인과 실용적인 기능을 결합한
              <br className="desktop-only" />
              YKINAS 프리미엄 템플릿을 만나보세요.
            </p>
          </div>

          {templateLoading ? (
            <div className="loading-shimmer">
              <span />
              템플릿 정보를 불러오는 중입니다.
            </div>
          ) : latestTemplate ? (
            <div className="highlight-flex">
              <div className="highlight-content">
                <span className="cat-tag">
                  {latestTemplate.category || 'PREMIUM TEMPLATE'}
                </span>

                <h3>{latestTemplate.title}</h3>

                <p className="highlight-desc">
                  {latestTemplate.description}
                </p>

                <ul className="feature-list">
                  <li>
                    <CheckCircle2 size={18} />
                    하이엔드 최적화 UI/UX 디자인
                  </li>
                  <li>
                    <CheckCircle2 size={18} />
                    {latestTemplate.price_info || '상담 후 결정'}
                  </li>
                  <li>
                    <CheckCircle2 size={18} />
                    SEO 및 모바일 환경 대응
                  </li>
                </ul>

                <Button
                  text="템플릿 자세히 보기"
                  onClick={() => navigate('/templates')}
                />
              </div>

              <div
                className="highlight-image"
                onClick={() => navigate('/templates')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') navigate('/templates');
                }}
              >
                {latestTemplate.thumbnail_url ? (
                  <img
                    src={latestTemplate.thumbnail_url}
                    alt={latestTemplate.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="template-image-placeholder">
                    <Laptop size={52} />
                    <span>YKINAS TEMPLATE</span>
                  </div>
                )}

                <div className="template-image-caption">
                  <span>DISCOVER MORE</span>
                  <ArrowRight size={20} />
                </div>
              </div>
            </div>
          ) : (
            <div className="template-empty">
              <span>NEW COLLECTION</span>
              <p>새로운 템플릿을 준비하고 있습니다.</p>
            </div>
          )}
        </div>
      </section>

      {/* ======================================
          PROCESS SECTION
      ====================================== */}

      <section className="process-section">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">HOW WE WORK</span>
              <h2>
                One Process.
                <br />
                <span className="highlight">Complete Delivery.</span>
              </h2>
            </div>

            <p>
              불필요한 중간 과정 없이
              <br className="desktop-only" />
              기획부터 운영까지 직접 진행합니다.
            </p>
          </div>

          <div className="process-grid">
            <article className="process-item">
              <div className="process-icon">
                <Search size={24} />
              </div>
              <span>STEP 01</span>
              <h3>Planning</h3>
              <p>요구사항 분석 및<br />프로젝트 방향 설정</p>
            </article>

            <div className="process-arrow">
              <ChevronRight size={20} />
            </div>

            <article className="process-item">
              <div className="process-icon">
                <Palette size={24} />
              </div>
              <span>STEP 02</span>
              <h3>Design</h3>
              <p>브랜드 분석 및<br />UI/UX 디자인</p>
            </article>

            <div className="process-arrow">
              <ChevronRight size={20} />
            </div>

            <article className="process-item">
              <div className="process-icon">
                <Code2 size={24} />
              </div>
              <span>STEP 03</span>
              <h3>Development</h3>
              <p>프론트엔드 개발 및<br />기능 구현</p>
            </article>

            <div className="process-arrow">
              <ChevronRight size={20} />
            </div>

            <article className="process-item">
              <div className="process-icon">
                <Rocket size={24} />
              </div>
              <span>STEP 04</span>
              <h3>Launch</h3>
              <p>검수 및 배포<br />운영과 유지보수</p>
            </article>
          </div>
        </div>
      </section>

      {/* ======================================
          PORTFOLIO SECTION
      ====================================== */}

      <section className="home-portfolio ykinas-portfolio">
        <div className="section-inner">
          <div className="section-heading portfolio-heading">
            <div>
              <span className="section-eyebrow">SELECTED WORKS</span>
              <h2>
                Latest
                <span className="highlight"> Projects.</span>
              </h2>
            </div>

            <button
              type="button"
              className="text-link"
              onClick={() => navigate('/portfolio')}
            >
              VIEW ALL PROJECTS
              <ArrowRight size={18} />
            </button>
          </div>

          {previewProjects.length > 0 ? (
            <div className="portfolio-preview-list">
              {previewProjects.map((project) => (
                <PreviewItem
                  key={project.id}
                  project={project}
                  navigate={navigate}
                />
              ))}
            </div>
          ) : (
            <div className="portfolio-empty">
              <Code2 size={30} />
              <p>프로젝트를 준비하고 있습니다.</p>
            </div>
          )}

          <div className="view-more-center">
            <Button
              text="전체 포트폴리오 보기"
              onClick={() => navigate('/portfolio')}
            />
          </div>
        </div>
      </section>

      {/* ======================================
          FINAL CTA
      ====================================== */}

      <section className="home-final-cta">
        <div className="cta-orbit orbit-one" />
        <div className="cta-orbit orbit-two" />

        <div className="cta-content">
          <span className="section-eyebrow">LET'S BUILD SOMETHING GREAT</span>

          <h2>
            Your Next Project.
            <br />
            <span className="highlight">Starts Here.</span>
          </h2>

          <p>
            새로운 홈페이지와 쇼핑몰, 기능 개선까지.
            <br />
            비즈니스에 필요한 디지털 솔루션을 함께 설계합니다.
          </p>

          <Button
            text="프로젝트 의뢰하기"
            onClick={handleInquiry}
          />

          <span className="cta-footnote">
            YKINAS · WEB & COMMERCE SOLUTIONS
          </span>
        </div>
      </section>

    </div>
  );
}

export default Home;
