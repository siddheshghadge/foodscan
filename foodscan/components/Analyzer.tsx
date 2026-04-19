
import React, { useState, useRef, useCallback } from 'react';
import { extractIngredientsFromImage } from '../services/geminiService';

interface AnalyzerProps {
  onAnalyze: (name: string, ingredients: string) => void;
  isLoading: boolean;
}

const SAMPLES = [
  { name: 'Sugary Soda', emoji: '🥤', color: '#fee2e2', ingredients: 'Carbonated water, high fructose corn syrup, caramel color, phosphoric acid, natural flavors, caffeine.' },
  { name: 'Organic Oats', emoji: '🌾', color: '#d1fae5', ingredients: 'Whole grain rolled oats, flax seeds, chia seeds, cinnamon.' },
  { name: 'Classic Cookies', emoji: '🍪', color: '#fef3c7', ingredients: 'Enriched flour, sugar, vegetable oil (partially hydrogenated), semi-sweet chocolate chips, high fructose corn syrup, salt, sodium benzoate.' },
  { name: 'Greek Yogurt', emoji: '🥛', color: '#ede9fe', ingredients: 'Pasteurized grade A non-fat milk, live and active cultures (S. thermophilus, L. bulgaricus, L. acidophilus, Bifidus, L. casei).' },
];

const TIPS = [
  { icon: '📋', text: 'Paste directly from grocery websites' },
  { icon: '🎤', text: 'Use the mic to dictate ingredients' },
  { icon: '📷', text: 'Scan a product label with your camera' },
  { icon: '🧪', text: 'Try a sample to see how it works' },
];

const Analyzer: React.FC<AnalyzerProps> = ({ onAnalyze, isLoading }) => {
  const [productName, setProductName] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [isListening, setIsListening] = useState<string | null>(null);
  const [isScanningImage, setIsScanningImage] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [activeSample, setActiveSample] = useState<string | null>(null);
  const [charCount, setCharCount] = useState(0);
  const [step, setStep] = useState(1);
  const [showTip, setShowTip] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Cycle tips
  React.useEffect(() => {
    const t = setInterval(() => setShowTip(p => (p + 1) % TIPS.length), 3000);
    return () => clearInterval(t);
  }, []);

  const handleIngredientsChange = (val: string) => {
    setIngredients(val);
    setCharCount(val.length);
    if (val.trim() && step === 1) setStep(2);
    if (!val.trim()) setStep(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ingredients.trim()) return;
    setStep(3);
    onAnalyze(productName, ingredients);
  };

  const processFile = async (file: File) => {
    if (!file) return;
    setIsScanningImage(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const result = reader.result as string;
          const base64String = result.split(',')[1];
          const extractedText = await extractIngredientsFromImage(base64String, file.type);
          if (extractedText) {
            setIngredients(prev => prev ? `${prev}\n${extractedText}` : extractedText);
            setCharCount(extractedText.length);
            setStep(2);
          } else {
            alert('Could not clearly detect ingredients in the image.');
          }
        } catch {
          alert('Failed to analyze the image with AI.');
        } finally {
          setIsScanningImage(false);
          if (fileInputRef.current) fileInputRef.current.value = '';
        }
      };
      reader.readAsDataURL(file);
    } catch {
      setIsScanningImage(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) processFile(file);
  }, []);

  const startVoiceInput = (field: 'name' | 'ingredients') => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { alert('Speech recognition not supported in this browser.'); return; }
    const recognition = new SR();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.onstart = () => setIsListening(field);
    recognition.onend = () => setIsListening(null);
    recognition.onerror = () => setIsListening(null);
    recognition.onresult = (event: any) => {
      const t = event.results[0][0].transcript;
      if (field === 'name') setProductName(prev => prev ? `${prev} ${t}` : t);
      else handleIngredientsChange(ingredients ? `${ingredients} ${t}` : t);
    };
    recognition.start();
  };

  const applySample = (sample: typeof SAMPLES[0]) => {
    setActiveSample(sample.name);
    setProductName(sample.name);
    setIngredients(sample.ingredients);
    setCharCount(sample.ingredients.length);
    setStep(2);
    setTimeout(() => setActiveSample(null), 600);
  };

  const clearForm = () => {
    setProductName('');
    setIngredients('');
    setCharCount(0);
    setActiveSample(null);
    setStep(1);
  };

  const ingredientWords = ingredients.trim().split(/[\s,]+/).filter(Boolean).length;

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '2rem 1rem 4rem' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 10,
          background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
          border: '1px solid #a7f3d0', borderRadius: 50, padding: '8px 20px',
          marginBottom: 16, fontSize: 13, fontWeight: 700, color: '#065f46',
          letterSpacing: 1,
        }}>
          <span>🧬</span> AI-POWERED FOOD INTELLIGENCE
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 900, color: '#111827', margin: 0, lineHeight: 1.1 }}>
          Product Analysis
        </h1>
        <p style={{ color: '#6b7280', marginTop: 10, fontSize: 16 }}>
          Understand exactly what's in your food in seconds.
        </p>
      </div>

      {/* Step Indicator */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: '2rem' }}>
        {[
          { n: 1, label: 'Add Ingredients' },
          { n: 2, label: 'Review' },
          { n: 3, label: 'Results' },
        ].map((s, i, arr) => (
          <React.Fragment key={s.n}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 800, fontSize: 14,
                background: step >= s.n ? 'linear-gradient(135deg, #059669, #10b981)' : '#f3f4f6',
                color: step >= s.n ? '#fff' : '#9ca3af',
                boxShadow: step === s.n ? '0 0 0 4px rgba(16,185,129,0.2)' : 'none',
                transition: 'all 0.4s ease',
              }}>{step > s.n ? '✓' : s.n}</div>
              <span style={{ fontSize: 12, fontWeight: 600, color: step >= s.n ? '#065f46' : '#9ca3af', transition: 'color 0.3s' }}>
                {s.label}
              </span>
            </div>
            {i < arr.length - 1 && (
              <div style={{ flex: 1, maxWidth: 60, height: 2, borderRadius: 2, background: step > s.n ? 'linear-gradient(90deg,#059669,#10b981)' : '#e5e7eb', transition: 'background 0.4s ease' }} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Main Card */}
      <div style={{
        background: '#fff', borderRadius: 28, overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(16,185,129,0.1), 0 4px 16px rgba(0,0,0,0.06)',
        border: '1px solid #ecfdf5', position: 'relative',
      }}>
        {/* Green accent bar */}
        <div style={{ height: 4, background: 'linear-gradient(90deg, #059669, #10b981, #34d399)', borderRadius: '28px 28px 0 0' }} />

        {/* Loading Overlay */}
        {isLoading && (
          <div style={{
            position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.85)',
            backdropFilter: 'blur(8px)', zIndex: 20, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 16,
          }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              border: '4px solid #d1fae5', borderTopColor: '#059669',
              animation: 'spin 0.8s linear infinite',
            }} />
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontWeight: 800, fontSize: 18, color: '#065f46', margin: 0 }}>Analyzing Ingredients</p>
              <p style={{ color: '#6b7280', fontSize: 14, margin: '4px 0 0' }}>Our AI is scanning every component…</p>
            </div>
          </div>
        )}

        <div style={{ padding: '2.5rem' }}>
          {/* Top bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {ingredientWords > 0 && (
                <span style={{
                  background: 'linear-gradient(135deg,#ecfdf5,#d1fae5)', color: '#065f46',
                  border: '1px solid #a7f3d0', borderRadius: 20, padding: '4px 12px',
                  fontSize: 12, fontWeight: 700, animation: 'fadeIn 0.3s ease',
                }}>
                  {ingredientWords} ingredient{ingredientWords !== 1 ? 's' : ''} detected
                </span>
              )}
            </div>
            <button
              onClick={clearForm}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#9ca3af', fontSize: 12, fontWeight: 700,
                letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 6,
                textTransform: 'uppercase', padding: 8,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#ef4444')}
              onMouseLeave={e => (e.currentTarget.style.color = '#9ca3af')}
            >
              <i className="fas fa-trash-alt" /> Clear
            </button>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Product Name */}
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#374151', marginBottom: 8, letterSpacing: 0.5 }}>
                PRODUCT NAME <span style={{ color: '#9ca3af', fontWeight: 400 }}>(Optional)</span>
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  placeholder="e.g. Granola Bars, Pringles…"
                  value={productName}
                  onChange={e => setProductName(e.target.value)}
                  disabled={isLoading}
                  style={{
                    width: '100%', boxSizing: 'border-box',
                    padding: '14px 52px 14px 16px', borderRadius: 14,
                    border: '2px solid #e5e7eb', fontSize: 15, outline: 'none',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                    background: '#fafafa',
                  }}
                  onFocus={e => {
                    e.target.style.borderColor = '#10b981';
                    e.target.style.boxShadow = '0 0 0 4px rgba(16,185,129,0.12)';
                    e.target.style.background = '#fff';
                  }}
                  onBlur={e => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'none';
                    e.target.style.background = '#fafafa';
                  }}
                />
                <button
                  type="button"
                  onClick={() => startVoiceInput('name')}
                  title="Voice input"
                  style={{
                    position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                    width: 36, height: 36, borderRadius: 10, border: 'none', cursor: 'pointer',
                    background: isListening === 'name' ? 'linear-gradient(135deg,#059669,#10b981)' : '#f3f4f6',
                    color: isListening === 'name' ? '#fff' : '#6b7280',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14, transition: 'all 0.2s',
                    boxShadow: isListening === 'name' ? '0 0 0 6px rgba(16,185,129,0.2)' : 'none',
                    animation: isListening === 'name' ? 'pulse 1s infinite' : 'none',
                  }}
                >
                  <i className="fas fa-microphone" />
                </button>
              </div>
            </div>

            {/* Ingredients */}
            <div>
              <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, fontWeight: 700, color: '#374151', marginBottom: 8, letterSpacing: 0.5 }}>
                <span>INGREDIENT LIST <span style={{ color: '#ef4444' }}>*</span></span>
                <span style={{ fontWeight: 400, color: charCount > 0 ? '#10b981' : '#9ca3af', fontSize: 12 }}>
                  {charCount} chars
                  {isListening === 'ingredients' && (
                    <span style={{ color: '#10b981', marginLeft: 8, animation: 'pulse 1s infinite' }}>
                      <i className="fas fa-circle" style={{ fontSize: 8 }} /> Listening…
                    </span>
                  )}
                </span>
              </label>
              <div style={{ position: 'relative' }}>
                <textarea
                  required
                  placeholder="Paste or type the ingredient list here…"
                  value={ingredients}
                  onChange={e => handleIngredientsChange(e.target.value)}
                  rows={6}
                  disabled={isLoading}
                  style={{
                    width: '100%', boxSizing: 'border-box',
                    padding: '14px 52px 14px 16px', borderRadius: 14,
                    border: `2px solid ${ingredients && step >= 2 ? '#a7f3d0' : '#e5e7eb'}`,
                    fontSize: 15, outline: 'none', resize: 'vertical',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                    background: '#fafafa', lineHeight: 1.6,
                  }}
                  onFocus={e => { e.target.style.borderColor = '#10b981'; e.target.style.boxShadow = '0 0 0 4px rgba(16,185,129,0.12)'; e.target.style.background = '#fff'; }}
                  onBlur={e => { e.target.style.borderColor = ingredients ? '#a7f3d0' : '#e5e7eb'; e.target.style.boxShadow = 'none'; e.target.style.background = '#fafafa'; }}
                />
                <button
                  type="button"
                  onClick={() => startVoiceInput('ingredients')}
                  title="Voice input"
                  style={{
                    position: 'absolute', right: 12, top: 14,
                    width: 36, height: 36, borderRadius: 10, border: 'none', cursor: 'pointer',
                    background: isListening === 'ingredients' ? 'linear-gradient(135deg,#059669,#10b981)' : '#f3f4f6',
                    color: isListening === 'ingredients' ? '#fff' : '#6b7280',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14, transition: 'all 0.2s',
                    boxShadow: isListening === 'ingredients' ? '0 0 0 6px rgba(16,185,129,0.2)' : 'none',
                  }}
                >
                  <i className="fas fa-microphone" />
                </button>
              </div>
            </div>

            {/* Drag & Drop / Camera */}
            <div
              onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => !isLoading && !isScanningImage && fileInputRef.current?.click()}
              style={{
                borderRadius: 16, border: `2px dashed ${isDragging ? '#10b981' : '#d1fae5'}`,
                background: isDragging ? 'rgba(16,185,129,0.05)' : '#f0fdf4',
                padding: '1.5rem', cursor: 'pointer', textAlign: 'center',
                transition: 'all 0.2s',
                transform: isDragging ? 'scale(1.01)' : 'scale(1)',
                boxShadow: isDragging ? '0 0 20px rgba(16,185,129,0.15)' : 'none',
              }}
            >
              {isScanningImage ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, color: '#059669' }}>
                  <i className="fas fa-spinner fa-spin" style={{ fontSize: 20 }} />
                  <span style={{ fontWeight: 700 }}>Extracting ingredients from image…</span>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{isDragging ? '✅' : '📸'}</div>
                  <p style={{ fontWeight: 700, color: '#059669', margin: 0, fontSize: 15 }}>
                    {isDragging ? 'Drop it!' : 'Drag & drop an image, or click to scan'}
                  </p>
                  <p style={{ color: '#6b7280', fontSize: 12, margin: '4px 0 0' }}>
                    Supports JPG, PNG, HEIC — our AI reads the label automatically
                  </p>
                </div>
              )}
            </div>
            <input type="file" accept="image/*" capture="environment" ref={fileInputRef} onChange={handleImageUpload} style={{ display: 'none' }} />

            {/* Sample Chips */}
            <div>
              <p style={{ fontSize: 11, fontWeight: 800, color: '#9ca3af', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12, margin: '0 0 10px' }}>
                🔬 Try a sample
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {SAMPLES.map(s => (
                  <button
                    key={s.name} type="button"
                    onClick={() => applySample(s)}
                    style={{
                      background: activeSample === s.name ? '#059669' : s.color,
                      color: activeSample === s.name ? '#fff' : '#374151',
                      border: 'none', borderRadius: 20,
                      padding: '8px 16px', fontSize: 13, fontWeight: 700, cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: 6,
                      transition: 'all 0.2s',
                      transform: activeSample === s.name ? 'scale(0.96)' : 'scale(1)',
                      boxShadow: activeSample === s.name ? `0 4px 12px rgba(5,150,105,0.3)` : '0 1px 4px rgba(0,0,0,0.06)',
                    }}
                  >
                    <span>{s.emoji}</span> {s.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Analyze Button */}
            <button
              type="submit"
              disabled={isLoading || !ingredients.trim()}
              style={{
                width: '100%', padding: '18px', borderRadius: 16, border: 'none',
                background: isLoading || !ingredients.trim()
                  ? '#f3f4f6'
                  : 'linear-gradient(135deg, #059669, #10b981)',
                color: isLoading || !ingredients.trim() ? '#9ca3af' : '#fff',
                fontSize: 18, fontWeight: 800, cursor: isLoading || !ingredients.trim() ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                transition: 'all 0.3s',
                boxShadow: isLoading || !ingredients.trim() ? 'none' : '0 8px 24px rgba(16,185,129,0.35)',
                letterSpacing: 0.5,
              }}
              onMouseEnter={e => {
                if (!isLoading && ingredients.trim()) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(16,185,129,0.45)';
                }
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = isLoading || !ingredients.trim() ? 'none' : '0 8px 24px rgba(16,185,129,0.35)';
              }}
            >
              {isLoading ? (
                <><i className="fas fa-dna fa-spin" /> Sequencing Ingredients…</>
              ) : (
                <><i className="fas fa-shield-halved" /> Analyze Now</>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Rotating Tip */}
      <div style={{
        marginTop: '1.5rem', background: '#fff', borderRadius: 18,
        padding: '16px 20px', border: '1px solid #f3f4f6',
        display: 'flex', alignItems: 'center', gap: 14,
        boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
        transition: 'all 0.5s',
      }}>
        <span style={{ fontSize: 22 }}>{TIPS[showTip].icon}</span>
        <div>
          <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#374151' }}>Pro Tip</p>
          <p style={{ margin: '2px 0 0', fontSize: 13, color: '#6b7280' }}>{TIPS[showTip].text}</p>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
          {TIPS.map((_, i) => (
            <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: i === showTip ? '#10b981' : '#e5e7eb', transition: 'background 0.3s' }} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
      `}</style>
    </div>
  );
};

export default Analyzer;
