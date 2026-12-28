import React, { useState, useEffect } from 'react';
import '../style/Footer.scss';
import naverTalkIcon from '../assets/images/logo_navertalk_02.png';
import designCertImg from '../assets/images/design_cert_ykinas.webp'; // 변환한 webp 경로

function Footer() {
  const currentYear = new Date().getFullYear();
  const [isCertOpen, setIsCertOpen] = useState(false);

  // ESC 키로 닫기 & 모달 오픈 시 배경 스크롤 잠금
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsCertOpen(false);
    };

    if (isCertOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCertOpen]);

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* 상단: 비즈니스 정보 */}
        <div className="business-info">
          <span className="info-item"><strong>상호명</strong> 와이키나스 (YKINAS)</span>
          <span className="info-item"><strong>대표자</strong> 김용관</span>
          <span className="info-item"><strong>사업자등록번호</strong> 699-22-02120</span>
          <span className="info-item">
            <strong>통신판매업신고번호</strong> 제2026—인천부평-0920호
            <button
              type="button"
              className="biz-info-btn"
              onClick={() => window.open('http://www.ftc.go.kr/bizCommPop.do?wrkr_no=6992202120', 'bizCommPop', 'width=750, height=950, scrollbars=yes')}
            >
              [사업자정보확인]
            </button>
          </span>
          <span className="info-item"><strong>주소</strong> 인천광역시 부평구 시장로 33, 7층</span>
        </div>

        {/* 중단: 인증 배지 그룹 및 소셜 링크 */}
        <div className="footer-middle">
          <div className="cert-badges">
            <div className="cert-badge">
              <span className="badge-icon">✔</span>
              <span className="badge-text">중소벤처기업부 확인 중소기업</span>
            </div>

            {/* 클릭 가능한 버튼으로 변경 */}
            <button
              type="button"
              className="cert-badge cert-badge--design cert-badge--clickable"
              onClick={() => setIsCertOpen(true)}
              title="산업디자인전문회사 신고확인증 보기 (제 23190 호)"
            >
              <span className="badge-icon">✦</span>
              <span className="badge-text">산업디자인전문회사 정식등록</span>
            </button>
          </div>

          <div className="social-links">
            <a
              href="https://blog.naver.com/ykinas"
              target="_blank"
              rel="noopener noreferrer"
              className="naver-blog-btn"
            >
              <img src={naverTalkIcon} alt="와이키나스 네이버 블로그" />
              <span>와이키나스 블로그</span>
            </a>
          </div>
        </div>

        {/* 하단: 카피라이트 */}
        <p className="copyright">
          &copy; {currentYear} <strong>YKIN<span>Λ</span>S</strong>. All rights reserved.
        </p>
      </div>

      {/* 인증서 심플 이미지 라이트박스 */}
      {isCertOpen && (
        <div
          className="cert-modal-overlay"
          onClick={() => setIsCertOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="산업디자인전문회사 신고확인증"
        >
          <div className="cert-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="cert-modal-close"
              onClick={() => setIsCertOpen(false)}
              aria-label="닫기"
            >
              ✕
            </button>
            <img
              src={designCertImg}
              alt="와이키나스 산업디자인전문회사 신고확인증 제 23190 호"
              loading="lazy"
            />
          </div>
        </div>
      )}
    </footer>
  );
}

export default Footer;
