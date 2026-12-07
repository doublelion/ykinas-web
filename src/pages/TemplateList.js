import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { MessageCircle, Eye } from 'lucide-react';
import '../style/TemplateList.scss';

const TemplateItem = ({ tpl, expandedId, setExpandedId }) => {
  const isExpanded = expandedId === tpl.id;
  const descriptionRef = useRef(null);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    if (descriptionRef.current) {
      // 실제 높이가 2줄 높이(약 48px)보다 크면 더보기 노출
      setShowBtn(descriptionRef.current.scrollHeight > 50);
    }
  }, [tpl.description]);

  return (
    <article id={tpl.id} className="template-card">
      <div className="card-image">
        <img
          src={tpl.thumbnail_url}
          alt={tpl.title}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600';
          }}
        />
        <div className="overlay">
          <div className="action-buttons">
            {tpl.is_external ? (
              <a href={tpl.external_link} target="_blank" rel="noopener noreferrer">
                <button className="btn-demo"><Eye size={16} /> 샘플 사이트</button>
              </a>
            ) : (
              <Link to={`/templates/${tpl.id}`}>
                <button className="btn-demo"><Eye size={16} /> 데모 보기</button>
              </Link>
            )}
            <Link to="/contact">
              <button className="btn-price"><MessageCircle size={16} /> 견적 상담</button>
            </Link>
          </div>
        </div>
      </div>

      <div className="card-info">
        <div className="info-top">
          <span className="category">{tpl.category}</span>
          <span className="price">{tpl.price_info || '상담 후 결정'}</span>
        </div>
        <h3>{tpl.title}</h3>

        <div className={`desc-wrap ${isExpanded ? 'expanded' : ''}`}>
          <p className="desc-text" ref={descriptionRef}>
            {tpl.description}
          </p>
          {(showBtn || isExpanded) && (
            <button
              className="btn-inline-more"
              onClick={(e) => {
                e.preventDefault();
                setExpandedId(isExpanded ? null : tpl.id);
              }}
            >
              {isExpanded ? ' [접기]' : '... 더보기'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

function TemplateList() {
  const location = useLocation();
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('ALL');
  const [hasMore, setHasMore] = useState(true);
  const [expandedId, setExpandedId] = useState(null);
  const ITEMS_PER_PAGE = 6;

  const categories = ['ALL', 'COMMERCE', 'PORTFOLIO'];

  // 데이터 페칭 로직 단일화
  const loadData = useCallback(async (isInitial = false) => {
    setLoading(true);
    const start = isInitial ? 0 : templates.length;
    const end = start + ITEMS_PER_PAGE - 1;

    let query = supabase.from('templates').select('*', { count: 'exact' });
    query = query.neq('category', 'CORPORATE');
    if (filter !== 'ALL') {
      query = query.ilike('category', `%${filter.trim()}%`);
    }

    const { data, count, error } = await query
      .order('created_at', { ascending: false })
      .range(start, end);

    if (!error && data) {
      setTemplates((prev) => (isInitial ? data : [...prev, ...data]));
      setHasMore(count > (isInitial ? data.length : templates.length + data.length));
    }
    setLoading(false);
  }, [filter, templates.length]);

  // 1. 초기 진입 및 필터 변경 시 데이터 로드 (누락되었던 부분 복구)
  useEffect(() => {
    loadData(true);
  }, [filter]);

  // 2. 데이터 로딩 완료 후 해시(#latest 또는 #tpl-cafe24-03 등)에 맞춰 해당 카드로 이동
  useEffect(() => {
    if (!loading && templates.length > 0 && location.hash) {
      const hashValue = location.hash.replace('#', '');
      const targetId = hashValue === 'latest' ? templates[0].id : hashValue;
      const targetEl = document.getElementById(targetId);

      if (targetEl) {
        const timer = setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, [loading, templates, location.hash]);

  return (
    <section className="ykinas-templates">
      <div className="template-header">
        <span className="sub-title">PREMIUM ASSETS</span>
        <h2 className="main-title">
          READY-TO-USE <br />
          <span className="highlight">TEMPLATES</span>
        </h2>
      </div>

      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={filter === cat ? 'active' : ''}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="template-grid">
        {templates.map((tpl) => (
          <TemplateItem
            key={tpl.id}
            tpl={tpl}
            expandedId={expandedId}
            setExpandedId={setExpandedId}
          />
        ))}
      </div>

      {loading && <div className="loading-msg">데이터를 불러오는 중...</div>}

      {hasMore && !loading && (
        <div className="portfolio-footer">
          <button className="btn-loadmore" onClick={() => loadData(false)}>
            LOAD MORE
          </button>
        </div>
      )}

      {!hasMore && templates.length > 0 && (
        <div className="portfolio-footer">
          <p className="end-msg">모든 템플릿을 불러왔습니다.</p>
        </div>
      )}
    </section>
  );
}

export default TemplateList;
