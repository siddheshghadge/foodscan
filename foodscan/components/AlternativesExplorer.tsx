
import React, { useState, useEffect } from 'react';
import { getHealthySwaps } from '../services/geminiService';
import { HealthySwap } from '../types';

const CATEGORIES = [
  { name: 'Breakfast', icon: '🌅', color: '#fef3c7', border: '#fde68a', text: '#92400e', query: 'Sugary cereal or white bread', desc: 'Cereals, bread & pastries' },
  { name: 'Snacks', icon: '🍿', color: '#fce7f3', border: '#fbcfe8', text: '#9d174d', query: 'Potato chips or crackers', desc: 'Chips, crackers & more' },
  { name: 'Beverages', icon: '🥤', color: '#dbeafe', border: '#bfdbfe', text: '#1e3a8a', query: 'Sweetened soda or juice', desc: 'Sodas, juice & energy drinks' },
  { name: 'Condiments', icon: '🫙', color: '#ede9fe', border: '#ddd6fe', text: '#5b21b6', query: 'Mayonnaise or ketchup', desc: 'Sauces, dips & spreads' },
  { name: 'Dairy', icon: '🥛', color: '#d1fae5', border: '#a7f3d0', text: '#065f46', query: 'Sweetened yogurt or coffee creamer', desc: 'Yogurt, cheese & creamer' },
  { name: 'Desserts', icon: '🍰', color: '#fee2e2', border: '#fecaca', text: '#991b1b', query: 'Ice cream or chocolate bars', desc: 'Sweets & treats' },
];

const POPULAR = ['Peanut butter', 'White rice', 'Instant noodles', 'Energy drinks', 'White bread'];

const BOOST_COLORS: Record<string, { bg: string; text: string }> = {
  default: { bg: '#d1fae5', text: '#065f46' },
};

const getBoostStyle = (boost: string) => {
  const lower = boost.toLowerCase();
  if (lower.includes('excellent') || lower.includes('great')) return { bg: '#d1fae5', text: '#065f46' };
  if (lower.includes('good') || lower.includes('moderate')) return { bg: '#dbeafe', text: '#1e3a8a' };
  return { bg: '#ede9fe', text: '#5b21b6' };
};

const AlternativesExplorer: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<HealthySwap | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [showRecent, setShowRecent] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('recentSwapSearches');
    if (stored) setRecentSearches(JSON.parse(stored));
  }, []);

  const saveSearch = (q: string) => {
    const updated = [q, ...recentSearches.filter(r => r !== q)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentSwapSearches', JSON.stringify(updated));
  };

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    saveSearch(searchQuery.trim());
    setShowRecent(false);
    try {
      const data = await getHealthySwaps(searchQuery);
      setResult(data);
    } catch {
      setError('Failed to find alternatives. Please try another search.');
    } finally {
      setLoading(false);
    }
  };

  const startVoiceInput = () => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;
    const recognition = new SR();
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const t = event.results[0][0].transcript;
      setQuery(t);
      handleSearch(t);
    };
    recognition.start();
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1rem 4rem' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 10,
          background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
          border: '1px solid #a7f3d0', borderRadius: 50, padding: '8px 20px',
          marginBottom: 16, fontSize: 13, fontWeight: 700, color: '#065f46', letterSpacing: 1,
        }}>
          <span>🔄</span> SMART SWAP ENGINE
        </div>
        <h1 style={{ fontSize: 40, fontWeight: 900, color: '#111827', margin: 0, lineHeight: 1.1 }}>
          Healthy Swaps Explorer
        </h1>
        <p style={{ color: '#6b7280', marginTop: 12, fontSize: 17, maxWidth: 480, margin: '12px auto 0' }}>
          Discover smarter alternatives to your everyday food choices — powered by AI.
        </p>
      </div>

      {/* Search Bar */}
      <div style={{ position: 'relative', marginBottom: '2rem' }}>
        <div style={{
          display: 'flex', alignItems: 'center',
          background: '#fff', borderRadius: 20,
          border: '2px solid #e5e7eb', boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
          overflow: 'hidden', transition: 'border-color 0.2s, box-shadow 0.2s',
        }}
          onFocus={() => setShowRecent(true)}
        >
          <span style={{ paddingLeft: 20, color: '#9ca3af', fontSize: 18 }}>🔍</span>
          <input
            type="text"
            placeholder="Search for any food (e.g. Peanut Butter, Oreos…)"
            value={query}
            onChange={e => { setQuery(e.target.value); setShowRecent(true); }}
            onKeyPress={e => e.key === 'Enter' && handleSearch(query)}
            onFocus={() => setShowRecent(true)}
            onBlur={() => setTimeout(() => setShowRecent(false), 200)}
            style={{
              flex: 1, padding: '18px 12px', border: 'none', outline: 'none',
              fontSize: 16, background: 'transparent', color: '#111827',
            }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, paddingRight: 10 }}>
            {query && (
              <button onClick={() => { setQuery(''); setResult(null); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', fontSize: 16, padding: 8 }}>
                <i className="fas fa-times" />
              </button>
            )}
            <button
              onClick={startVoiceInput}
              title="Voice search"
              style={{
                width: 44, height: 44, borderRadius: 14, border: 'none', cursor: 'pointer',
                background: isListening ? 'linear-gradient(135deg,#ef4444,#f87171)' : '#f3f4f6',
                color: isListening ? '#fff' : '#6b7280',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
                transition: 'all 0.2s',
                animation: isListening ? 'pulse 1s infinite' : 'none',
              }}
            >
              <i className="fas fa-microphone" />
            </button>
            <button
              onClick={() => handleSearch(query)}
              disabled={loading}
              style={{
                padding: '10px 22px', borderRadius: 14, border: 'none', cursor: 'pointer',
                background: 'linear-gradient(135deg,#059669,#10b981)', color: '#fff',
                fontWeight: 800, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8,
                transition: 'all 0.2s', boxShadow: '0 4px 12px rgba(16,185,129,0.3)',
              }}
            >
              {loading ? <i className="fas fa-spinner fa-spin" /> : 'Find Swaps'}
            </button>
          </div>
        </div>

        {/* Dropdown: Recent Searches */}
        {showRecent && recentSearches.length > 0 && !loading && (
          <div style={{
            position: 'absolute', top: 'calc(100% + 8px)', left: 0, right: 0,
            background: '#fff', borderRadius: 16, border: '1px solid #e5e7eb',
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)', zIndex: 50, overflow: 'hidden',
          }}>
            <p style={{ fontSize: 11, fontWeight: 800, color: '#9ca3af', letterSpacing: 1, textTransform: 'uppercase', padding: '12px 16px 8px' }}>Recent</p>
            {recentSearches.map(r => (
              <div
                key={r}
                onMouseDown={() => { setQuery(r); handleSearch(r); }}
                style={{
                  padding: '10px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
                  color: '#374151', fontSize: 14, fontWeight: 500,
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#f9fafb')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <i className="fas fa-history" style={{ color: '#9ca3af' }} />
                {r}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Popular Searches */}
      {!result && !loading && (
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: '2rem' }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 1 }}>🔥 Popular:</span>
          {POPULAR.map(p => (
            <button
              key={p}
              onClick={() => { setQuery(p); handleSearch(p); }}
              style={{
                background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 20,
                padding: '6px 14px', fontSize: 13, fontWeight: 600, color: '#374151', cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#d1fae5'; e.currentTarget.style.borderColor = '#a7f3d0'; e.currentTarget.style.color = '#065f46'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#f9fafb'; e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.color = '#374151'; }}
            >
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Category Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: '3rem' }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.name}
            onClick={() => {
              setActiveCategory(cat.name);
              setQuery(cat.name);
              handleSearch(cat.query);
              setTimeout(() => setActiveCategory(null), 600);
            }}
            style={{
              background: activeCategory === cat.name ? cat.border : cat.color,
              border: `2px solid ${activeCategory === cat.name ? cat.text : cat.border}`,
              borderRadius: 18, padding: '16px 12px', cursor: 'pointer', textAlign: 'left',
              transition: 'all 0.25s',
              transform: activeCategory === cat.name ? 'scale(0.97)' : 'scale(1)',
              boxShadow: activeCategory === cat.name ? `0 4px 16px ${cat.border}88` : '0 1px 4px rgba(0,0,0,0.04)',
            }}
            onMouseEnter={e => {
              if (activeCategory !== cat.name) {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = `0 8px 24px ${cat.border}88`;
              }
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.04)';
            }}
          >
            <div style={{ fontSize: 26, marginBottom: 6 }}>{cat.icon}</div>
            <div style={{ fontWeight: 800, color: cat.text, fontSize: 14 }}>{cat.name}</div>
            <div style={{ color: cat.text, opacity: 0.7, fontSize: 11, marginTop: 2 }}>{cat.desc}</div>
          </button>
        ))}
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, padding: '20px 24px', background: '#f9fafb', borderRadius: 20 }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(90deg,#e5e7eb,#f3f4f6,#e5e7eb)', backgroundSize: '200%', animation: 'shimmer 1.5s infinite' }} />
            <div style={{ flex: 1 }}>
              <div style={{ height: 14, background: 'linear-gradient(90deg,#e5e7eb,#f3f4f6,#e5e7eb)', backgroundSize: '200%', animation: 'shimmer 1.5s infinite', borderRadius: 8, marginBottom: 8, width: '60%' }} />
              <div style={{ height: 10, background: 'linear-gradient(90deg,#e5e7eb,#f3f4f6,#e5e7eb)', backgroundSize: '200%', animation: 'shimmer 1.5s infinite', borderRadius: 8, width: '40%' }} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ background: '#f9fafb', borderRadius: 20, padding: 24, height: 180 }}>
                <div style={{ height: 14, background: 'linear-gradient(90deg,#e5e7eb,#f3f4f6,#e5e7eb)', backgroundSize: '200%', animation: 'shimmer 1.5s infinite', borderRadius: 8, marginBottom: 12, width: '70%' }} />
                <div style={{ height: 10, background: 'linear-gradient(90deg,#e5e7eb,#f3f4f6,#e5e7eb)', backgroundSize: '200%', animation: 'shimmer 1.5s infinite', borderRadius: 8, marginBottom: 8 }} />
                <div style={{ height: 10, background: 'linear-gradient(90deg,#e5e7eb,#f3f4f6,#e5e7eb)', backgroundSize: '200%', animation: 'shimmer 1.5s infinite', borderRadius: 8, width: '80%' }} />
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', color: '#10b981', fontWeight: 700, marginTop: 24, animation: 'pulse 1.5s infinite' }}>
            🤖 AI is hunting for your healthiest options…
          </p>
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div style={{
          background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 16,
          padding: '20px 24px', textAlign: 'center', color: '#991b1b',
          display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'center',
        }}>
          <span style={{ fontSize: 24 }}>⚠️</span>
          <div>
            <p style={{ margin: 0, fontWeight: 700 }}>{error}</p>
            <p style={{ margin: '4px 0 0', fontSize: 13, opacity: 0.8 }}>Try searching for something else</p>
          </div>
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <div style={{ animation: 'fadeInUp 0.5s ease forwards' }}>
          {/* Original Product Banner */}
          <div style={{
            background: 'linear-gradient(135deg,#fff, #fef9ec)',
            borderRadius: 24, border: '1px solid #fde68a',
            padding: '24px 28px', marginBottom: 20,
            display: 'flex', alignItems: 'flex-start', gap: 20,
          }}>
            <div style={{ fontSize: 40 }}>🔎</div>
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontSize: 11, fontWeight: 800, color: '#92400e', letterSpacing: 1.5, textTransform: 'uppercase' }}>Original Product</p>
              <h2 style={{ margin: '6px 0 12px', fontSize: 26, fontWeight: 900, color: '#111827' }}>{result.originalProduct}</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {result.commonIssues.map((issue, i) => (
                  <span key={i} style={{
                    background: '#fef2f2', border: '1px solid #fecaca', color: '#991b1b',
                    borderRadius: 20, padding: '5px 12px', fontSize: 12, fontWeight: 700,
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    animation: `fadeInUp 0.4s ease ${i * 0.1}s both`,
                  }}>
                    ❌ {issue}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Alternatives Grid */}
          <h3 style={{ fontSize: 17, fontWeight: 800, color: '#374151', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            ✨ Healthier Alternatives
            <span style={{ background: '#d1fae5', color: '#065f46', fontSize: 12, padding: '2px 10px', borderRadius: 20, fontWeight: 700 }}>
              {result.alternatives.length} found
            </span>
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginBottom: 24 }}>
            {result.alternatives.map((alt, i) => {
              const boost = getBoostStyle(alt.ratingBoost);
              const isExpanded = expandedCard === i;
              return (
                <div
                  key={i}
                  onClick={() => setExpandedCard(isExpanded ? null : i)}
                  style={{
                    background: '#fff', borderRadius: 22,
                    border: `2px solid ${isExpanded ? '#a7f3d0' : '#f3f4f6'}`,
                    padding: 24, cursor: 'pointer',
                    transition: 'all 0.25s',
                    boxShadow: isExpanded ? '0 12px 32px rgba(16,185,129,0.15)' : '0 2px 8px rgba(0,0,0,0.05)',
                    transform: isExpanded ? 'translateY(-4px)' : 'translateY(0)',
                    animation: `fadeInUp 0.5s ease ${i * 0.12}s both`,
                    position: 'relative', overflow: 'hidden',
                  }}
                  onMouseEnter={e => {
                    if (!isExpanded) {
                      e.currentTarget.style.borderColor = '#d1fae5';
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(16,185,129,0.1)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isExpanded) {
                      e.currentTarget.style.borderColor = '#f3f4f6';
                      e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }
                  }}
                >
                  {/* Rank badge */}
                  <div style={{
                    position: 'absolute', top: 16, right: 16,
                    width: 28, height: 28, borderRadius: '50%',
                    background: i === 0 ? 'linear-gradient(135deg,#f59e0b,#fbbf24)' : i === 1 ? 'linear-gradient(135deg,#9ca3af,#d1d5db)' : 'linear-gradient(135deg,#d97706,#fbbf24)',
                    color: '#fff', fontWeight: 900, fontSize: 12,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    #{i + 1}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <div style={{
                      width: 42, height: 42, borderRadius: 12,
                      background: 'linear-gradient(135deg,#d1fae5,#a7f3d0)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
                      flexShrink: 0,
                    }}>
                      ✅
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontWeight: 800, fontSize: 16, color: '#111827', lineHeight: 1.2 }}>{alt.name}</h4>
                      <span style={{
                        display: 'inline-block', marginTop: 4,
                        background: boost.bg, color: boost.text, borderRadius: 20,
                        padding: '2px 10px', fontSize: 11, fontWeight: 700,
                      }}>
                        {alt.ratingBoost}
                      </span>
                    </div>
                  </div>

                  <p style={{ margin: 0, fontSize: 13, color: '#6b7280', lineHeight: 1.6 }}>{alt.why}</p>

                  {isExpanded && (
                    <div style={{
                      marginTop: 16, paddingTop: 16, borderTop: '1px solid #f3f4f6',
                      animation: 'fadeInUp 0.3s ease',
                    }}>
                      <p style={{ margin: '0 0 8px', fontSize: 12, fontWeight: 700, color: '#065f46' }}>Health Score Boost</p>
                      <div style={{ background: '#f3f4f6', borderRadius: 8, height: 8, overflow: 'hidden' }}>
                        <div style={{
                          height: '100%', borderRadius: 8,
                          background: 'linear-gradient(90deg,#059669,#34d399)',
                          width: i === 0 ? '90%' : i === 1 ? '75%' : '60%',
                          transition: 'width 0.6s ease',
                        }} />
                      </div>
                      <p style={{ margin: '12px 0 0', fontSize: 12, color: '#9ca3af' }}>Click again to collapse</p>
                    </div>
                  )}

                  {!isExpanded && (
                    <p style={{ margin: '12px 0 0', fontSize: 11, color: '#a7f3d0', textAlign: 'right', fontWeight: 700 }}>
                      Click to expand ↗
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* CTA Banner */}
          <div style={{
            background: 'linear-gradient(135deg, #059669, #047857)',
            borderRadius: 24, padding: '28px 32px',
            display: 'flex', flexDirection: 'column', gap: 16,
            boxShadow: '0 12px 40px rgba(5,150,105,0.3)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ color: '#fff', margin: 0, fontSize: 20, fontWeight: 900 }}>Analyze a specific brand?</h3>
                <p style={{ color: 'rgba(255,255,255,0.8)', margin: '6px 0 0', fontSize: 14 }}>
                  Paste its ingredient list for a precise AI health score — including deductions & bonuses.
                </p>
              </div>
              <button
                onClick={() => (window as any).navigateToAnalyze?.()}
                style={{
                  background: '#fff', color: '#059669', borderRadius: 16, border: 'none',
                  padding: '14px 28px', fontWeight: 800, fontSize: 15, cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.15)', transition: 'all 0.2s',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
              >
                🧬 Go to Analyzer →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!result && !loading && !error && (
        <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🥦</div>
          <h3 style={{ fontWeight: 800, color: '#374151', fontSize: 20, margin: '0 0 8px' }}>Ready to find healthier options?</h3>
          <p style={{ color: '#9ca3af', fontSize: 15, margin: 0 }}>Search for any food above or pick a category to get started.</p>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes pulse {
          0%,100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default AlternativesExplorer;
