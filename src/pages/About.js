import React, { useEffect } from 'react';
import '../style/About.scss';

const About = () => {
  useEffect(() => {
    document.title = 'About YKINAS | 홈페이지 제작 · 이커머스 개발';

    const description =
      'YKINAS는 기업형 홈페이지 제작, Shopify 및 Cafe24 쇼핑몰 구축, 맞춤형 웹 개발과 UI/UX 디자인을 제공하는 디지털 개발 스튜디오입니다.';

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }

    meta.content = description;

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': 'https://www.ykinas.com/#organization',
      name: '와이키나스 (YKINAS)',
      alternateName: 'YKINAS Digital Labs',
      url: 'https://www.ykinas.com/',
      description,
      founder: {
        '@type': 'Person',
        name: '김용관'
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: '시장로 33, 7층',
        addressLocality: '부평구',
        addressRegion: '인천광역시',
        addressCountry: 'KR'
      },
      areaServed: {
        '@type': 'Country',
        name: '대한민국'
      },
      sameAs: [
        'https://blog.naver.com/ykinas'
      ],
      knowsAbout: [
        '기업 홈페이지 제작',
        '브랜드 웹사이트 개발',
        '이커머스 구축',
        'Shopify 쇼핑몰 개발',
        'Cafe24 쇼핑몰 개발',
        'B2B 쇼핑몰 구축',
        'UI/UX 디자인',
        '프론트엔드 개발',
        '웹사이트 유지보수'
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'YKINAS Digital Services',
        itemListElement: [
          {
            '@type': 'OfferCatalog',
            name: 'Website Development'
          },
          {
            '@type': 'OfferCatalog',
            name: 'E-commerce Development'
          },
          {
            '@type': 'OfferCatalog',
            name: 'UI/UX Design & Frontend Development'
          },
          {
            '@type': 'OfferCatalog',
            name: 'Website Maintenance'
          }
        ]
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'ykinas-about-schema';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      document.getElementById('ykinas-about-schema')?.remove();
    };
  }, []);

  const services = [
    {
      number: '01',
      title: 'WEB DEVELOPMENT',
      description: '기업형 홈페이지, 브랜드 웹사이트 및 비즈니스 맞춤형 웹 플랫폼 구축'
    },
    {
      number: '02',
      title: 'E-COMMERCE',
      description: 'Shopify, Cafe24 기반 쇼핑몰 및 글로벌 이커머스 플랫폼 구축'
    },
    {
      number: '03',
      title: 'UI/UX & FRONTEND',
      description: '사용자 경험을 고려한 인터페이스 설계와 완성도 높은 프론트엔드 개발'
    },
    {
      number: '04',
      title: 'MAINTENANCE',
      description: '기능 개선, 오류 수정, 운영 관리 및 지속적인 기술 지원'
    }
  ];

  return (
    <main className="about-page">

      <section className="about-hero">
        <div className="about-inner">
          <span className="about-eyebrow">ABOUT YKINAS</span>

          <h1>
            Beyond Digital.
            <br />
            <span>Build What's Next.</span>
          </h1>

          <p className="about-lead">
            비즈니스의 가능성을 디지털 경험으로 구현합니다.
          </p>

          <p className="about-description">
            YKINAS는 기업형 홈페이지, 이커머스 플랫폼 및 맞춤형 웹 솔루션을
            기획하고 구축하는 디지털 개발 스튜디오입니다.
            <br /><br />
            17년 차 프론트엔드 개발 및 UI/UX 퍼블리싱 경험을 바탕으로
            기획, 디자인, 개발부터 배포와 유지보수까지 전 과정을 직접 수행합니다.
            <br /><br />
            Cafe24, Shopify 등 다양한 커머스 플랫폼은 물론 기업 맞춤형
            웹사이트와 웹 기반 서비스를 비즈니스 목적에 맞게 설계합니다.
          </p>
        </div>
      </section>

      <section className="about-services">
        <div className="about-inner">
          <div className="about-section-heading">
            <span>WHAT WE DO</span>
            <h2>Digital Capabilities</h2>
          </div>

          <div className="about-service-grid">
            {services.map((service) => (
              <article className="about-service-item" key={service.number}>
                <span className="service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-approach">
        <div className="about-inner">
          <span className="about-eyebrow">OUR APPROACH</span>
          <h2>
            One Partner.
            <br />
            Complete Execution.
          </h2>
          <p>
            외부 하청에 의존하지 않는 직접 수행 방식으로
            프로젝트의 일관성과 완성도를 관리합니다.
            비즈니스의 목적에 맞는 기술을 선택하고,
            실제 운영까지 고려한 지속 가능한 디지털 환경을 구축합니다.
          </p>

          <div className="about-keywords">
            <span>STRATEGY</span>
            <span>DESIGN</span>
            <span>DEVELOPMENT</span>
            <span>DEPLOYMENT</span>
            <span>MAINTENANCE</span>
          </div>
        </div>
      </section>

      <section className="about-business">
        <div className="about-inner">
          <span className="about-eyebrow">BUSINESS INFORMATION</span>
          <h2>YKINAS</h2>

          <dl>
            <div>
              <dt>Business Name</dt>
              <dd>와이키나스 (YKINAS)</dd>
            </div>
            <div>
              <dt>Representative</dt>
              <dd>김용관</dd>
            </div>
            <div>
              <dt>Business Address</dt>
              <dd>인천광역시 부평구 시장로 33, 7층</dd>
            </div>
            <div>
              <dt>Business Hours</dt>
              <dd>평일 10:00 – 19:00</dd>
            </div>
            <div>
              <dt>Business Type</dt>
              <dd>일반과세자 · 세금계산서 발행 가능</dd>
            </div>
          </dl>
        </div>
      </section>

    </main>
  );
};

export default About;