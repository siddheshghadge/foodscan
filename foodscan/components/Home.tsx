
import React, { useState } from 'react';

interface HomeProps {
  onStart: () => void;
}

const Home: React.FC<HomeProps> = ({ onStart }) => {
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [isIngredientModalOpen, setIsIngredientModalOpen] = useState(false);
  const [isSwapModalOpen, setIsSwapModalOpen] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 py-16 md:py-24">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left animate-in fade-in slide-in-from-bottom-8 duration-700">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Know exactly what's in <span className="text-emerald-600">your food.</span>
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-lg leading-relaxed">
            Scan. Analyze. Choose Healthy. Our intelligent analyzer breaks down ingredients to help you make better nutritional choices.
          </p>
          <div className="mt-10">
            <button
              onClick={onStart}
              className="px-8 py-4 bg-emerald-600 text-white rounded-2xl text-xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700 hover:-translate-y-1 transition-all active:translate-y-0 active:shadow-md"
            >
              Analyze Product <i className="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-8 justify-center md:justify-start animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both">
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-gray-800">100%</span>
              <span className="text-sm text-gray-500 font-medium">Data Driven</span>
            </div>
            <div className="w-px h-8 bg-gray-200"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-gray-800">Simple</span>
              <span className="text-sm text-gray-500 font-medium">Scoring System</span>
            </div>
          </div>
        </div>

        <div className="flex-1 relative animate-in fade-in zoom-in-95 duration-1000 delay-150 fill-mode-both">
          <div className="bg-emerald-100 rounded-3xl p-6 relative z-10 hover:scale-[1.02] transition-transform duration-500">
            <img 
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop" 
              alt="Healthy Nutritious Meal" 
              className="rounded-2xl shadow-xl w-full h-auto object-cover aspect-[3/2]"
            />
          </div>
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-yellow-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500 fill-mode-both">
        <FeatureCard 
          icon="fa-microscope" 
          title="Ingredient Check" 
          description="Identify hidden sugars, artificial colors, and harmful preservatives in seconds. Click to see how." 
          onClick={() => setIsIngredientModalOpen(true)}
          isInteractive
        />
        <FeatureCard 
          icon="fa-star" 
          title="Smart Rating" 
          description="Simple 0-10 score based on WHO guidelines that categorizes products from Excellent to Poor. Click to see details." 
          onClick={() => setIsRatingModalOpen(true)}
          isInteractive
        />
        <FeatureCard 
          icon="fa-apple-whole" 
          title="Healthier Swaps" 
          description="If a product fails the test, we suggest better generic alternatives. Click to see logic." 
          onClick={() => setIsSwapModalOpen(true)}
          isInteractive
        />
      </div>

      {/* About Us Section */}
      <div className="mt-32 pt-24 border-t border-emerald-100 animate-in fade-in duration-1000 delay-700 fill-mode-both">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          <div className="flex-1">
            <span className="inline-block px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-widest mb-4">About FoodScan</span>
            <h2 className="text-4xl font-black text-gray-900 mb-6 leading-tight">
              Driven by data, <br />
              <span className="text-emerald-600">Guided by health.</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              FoodScan was born out of a simple frustration: food labels are designed to be difficult to read. We believe that nutritional transparency should be a right, not a research project.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our platform uses advanced AI and a rigorous rule-based scoring engine to strip away marketing fluff and tell you exactly what's inside your favorite snacks and meals.
            </p>
          </div>
          
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <i className="fas fa-heart text-emerald-500 text-2xl mb-4"></i>
              <h4 className="font-bold text-gray-900 mb-2">Our Mission</h4>
              <p className="text-sm text-gray-500">To simplify healthy living by providing instant, honest product analysis for everyone.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <i className="fas fa-eye text-emerald-500 text-2xl mb-4"></i>
              <h4 className="font-bold text-gray-900 mb-2">Our Vision</h4>
              <p className="text-sm text-gray-500">A world where grocery shopping is stress-free and hidden additives are a thing of the past.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <i className="fas fa-shield-halved text-emerald-500 text-2xl mb-4"></i>
              <h4 className="font-bold text-gray-900 mb-2">Transparency</h4>
              <p className="text-sm text-gray-500">We don't accept brand partnerships. Our ratings are strictly based on ingredient lists.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <i className="fas fa-bolt text-emerald-500 text-2xl mb-4"></i>
              <h4 className="font-bold text-gray-900 mb-2">Innovation</h4>
              <p className="text-sm text-gray-500">Leveraging the latest in AI to map complex chemical names to simple health terms.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Ingredient Check Explanation Modal */}
      {isIngredientModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <i className="fas fa-microscope text-emerald-500"></i>
                The Analysis Process
              </h2>
              <button 
                onClick={() => setIsIngredientModalOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="p-8 space-y-8">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">1</div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Text Normalization</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">We clean the input text, removing formatting and standardizing chemical names to match our reference database of thousands of common food additives.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">2</div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Categorical Sorting</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">Ingredients are flagged against multiple checklists: hidden sugars (60+ names like Maltodextrin), high-processed oils, and synthetic colorings.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center font-bold">3</div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">AI Context Mapping</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">Gemini AI evaluates the combination of ingredients. It determines if an ingredient is acting as a natural fiber or a synthetic filler based on the overall product profile.</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <h4 className="font-bold text-gray-800 mb-2 italic">What we look for:</h4>
                <div className="flex flex-wrap gap-2">
                  {['Sugar Alcohols', 'Emulsifiers', 'Nitrates', 'Trans Fats', 'Whole Grains', 'Natural Sweeteners'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-500 uppercase tracking-tight">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-8 bg-gray-50 flex justify-center border-t border-gray-100">
              <button 
                onClick={() => setIsIngredientModalOpen(false)}
                className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all active:scale-95"
              >
                Clear as Crystal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rating System Modal */}
      {isRatingModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <i className="fas fa-star text-emerald-500"></i>
                Our Rating System
              </h2>
              <button 
                onClick={() => setIsRatingModalOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="p-8 space-y-8">
              <section>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 bg-emerald-100 text-emerald-600 text-xs rounded-full flex items-center justify-center">1</span>
                  The Scoring Base
                </h3>
                <p className="text-gray-600">Every product starts with a perfect base score of <span className="font-bold text-emerald-600">10 points</span>. Points are then added or deducted based on the ingredients list, strictly adhering to <span className="font-bold text-emerald-600">World Health Organization (WHO)</span> nutritional guidelines.</p>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
                  <h4 className="text-red-700 font-bold mb-4 flex items-center gap-2">
                    <i className="fas fa-minus-circle"></i> Deductions
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex justify-between text-sm text-red-800/80"><span>Added Sugar</span> <span className="font-bold">-2</span></li>
                    <li className="flex justify-between text-sm text-red-800/80"><span>Hydrogenated Oil</span> <span className="font-bold">-2</span></li>
                    <li className="flex justify-between text-sm text-red-800/80"><span>High Sodium</span> <span className="font-bold">-2</span></li>
                    <li className="flex justify-between text-sm text-red-800/80"><span>Artif. Preservatives</span> <span className="font-bold">-1</span></li>
                    <li className="flex justify-between text-sm text-red-800/80"><span>Artificial Colors</span> <span className="font-bold">-1</span></li>
                  </ul>
                </div>

                <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                  <h4 className="text-emerald-700 font-bold mb-4 flex items-center gap-2">
                    <i className="fas fa-plus-circle"></i> Bonuses
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex justify-between text-sm text-emerald-800/80"><span>No Added Sugar</span> <span className="font-bold">+2</span></li>
                    <li className="flex justify-between text-sm text-emerald-800/80"><span>Whole Grains</span> <span className="font-bold">+1</span></li>
                    <li className="flex justify-between text-sm text-emerald-800/80"><span>High Fiber</span> <span className="font-bold">+1</span></li>
                  </ul>
                </div>
              </div>

              <section>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 bg-emerald-100 text-emerald-600 text-xs rounded-full flex items-center justify-center">2</span>
                  Rating Categories
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-emerald-500 text-white p-3 rounded-xl text-center">
                    <div className="text-xs font-bold opacity-80 uppercase">8-10</div>
                    <div className="font-black">Excellent</div>
                  </div>
                  <div className="bg-lime-500 text-white p-3 rounded-xl text-center">
                    <div className="text-xs font-bold opacity-80 uppercase">6-7</div>
                    <div className="font-black">Good</div>
                  </div>
                  <div className="bg-amber-500 text-white p-3 rounded-xl text-center">
                    <div className="text-xs font-bold opacity-80 uppercase">4-5</div>
                    <div className="font-black">Average</div>
                  </div>
                  <div className="bg-red-500 text-white p-3 rounded-xl text-center">
                    <div className="text-xs font-bold opacity-80 uppercase">0-3</div>
                    <div className="font-black">Poor</div>
                  </div>
                </div>
              </section>
            </div>

            <div className="p-8 bg-gray-50 flex justify-center border-t border-gray-100">
              <button 
                onClick={() => setIsRatingModalOpen(false)}
                className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition-all active:scale-95"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Healthier Swaps Explanation Modal */}
      {isSwapModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <i className="fas fa-apple-whole text-emerald-500"></i>
                Healthier Swap Logic
              </h2>
              <button 
                onClick={() => setIsSwapModalOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="p-8 space-y-8">
              <section className="bg-red-50 p-6 rounded-2xl border border-red-100">
                <h3 className="text-lg font-bold text-red-900 mb-2">When do swaps appear?</h3>
                <p className="text-red-800/80 text-sm leading-relaxed">
                  Swaps are automatically generated when a product receives a <span className="font-bold">Poor (0-3)</span> or <span className="font-bold">Average (4-5) rating</span>. We believe it's not enough to say "this is bad"—we want to show you what's better.
                </p>
              </section>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                    <i className="fas fa-sync-alt"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Context-Aware Swapping</h4>
                    <p className="text-gray-600 text-sm">Our AI identifies the product category (e.g., snacks, beverages, dairy) and searches for generic alternatives that serve the same purpose but with better ingredients.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                    <i className="fas fa-check-double"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Nutritional Benchmarking</h4>
                    <p className="text-gray-600 text-sm">Suggested swaps are vetted for: lower added sugars, higher fiber content, and minimal industrial processing compared to the original analyzed product.</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100 flex items-start gap-4">
                <div className="text-blue-500 mt-1">
                  <i className="fas fa-lightbulb"></i>
                </div>
                <p className="text-xs text-blue-800 italic leading-relaxed">
                  Example: If you scan a high-sugar "Protein Bar", we might suggest "Roasted chickpeas" or "Whole almonds" as they provide similar protein benefits without the synthetic additives.
                </p>
              </div>
            </div>

            <div className="p-8 bg-gray-50 flex justify-center border-t border-gray-100">
              <button 
                onClick={() => setIsSwapModalOpen(false)}
                className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all active:scale-95"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  onClick?: () => void;
  isInteractive?: boolean;
}

const FeatureCard = ({ icon, title, description, onClick, isInteractive }: FeatureCardProps) => (
  <div 
    onClick={onClick}
    className={`bg-white p-8 rounded-3xl border border-emerald-50 hover:border-emerald-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group ${isInteractive ? 'cursor-pointer' : ''}`}
  >
    <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
      <i className={`fas ${icon} text-xl`}></i>
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center justify-between">
      {title}
      {isInteractive && <i className="fas fa-info-circle text-gray-300 text-sm group-hover:text-emerald-400 transition-colors"></i>}
    </h3>
    <p className="text-gray-500 leading-relaxed">{description}</p>
  </div>
);

export default Home;
