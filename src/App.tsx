/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Utensils, 
  Target, 
  Layout, 
  Smartphone, 
  TrendingUp, 
  Settings, 
  MessageCircle, 
  ChevronRight, 
  CheckCircle2,
  Clock,
  MapPin,
  CreditCard,
  Languages,
  Users,
  BarChart3,
  Zap
} from 'lucide-react';

const sections = [
  {
    id: 'analysis',
    title: '1. Business & Audience',
    icon: <Users className="w-5 h-5" />,
    content: (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-3">Target Audience Personas</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-stone-100 rounded-xl border border-stone-200">
              <p className="font-bold text-stone-900">Mama Amina (35-50)</p>
              <p className="text-sm text-stone-600 mt-1">Urban homemaker in Dar es Salaam. Values quality and family health. Prefers Swahili interface.</p>
            </div>
            <div className="p-4 bg-stone-100 rounded-xl border border-stone-200">
              <p className="font-bold text-stone-900">Busy Ben (25-35)</p>
              <p className="text-sm text-stone-600 mt-1">Corporate professional. Orders lunch and dinner kits. Values speed and mobile money integration.</p>
            </div>
            <div className="p-4 bg-stone-100 rounded-xl border border-stone-200">
              <p className="font-bold text-stone-900">Student Sarah (18-24)</p>
              <p className="text-sm text-stone-600 mt-1">University student. Looks for discounts, snacks, and "Instagrammable" food tips.</p>
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2">Unique Selling Points (USPs)</h3>
          <ul className="list-disc list-inside text-stone-700 space-y-1">
            <li>Farm-to-table freshness from local Tanzanian sources.</li>
            <li>Authentic local flavors with a modern culinary twist.</li>
            <li>Strong personal brand of Elly Lyimo (Trust & Quality).</li>
          </ul>
        </div>
      </div>
    )
  },
  {
    id: 'objectives',
    title: '2. Objectives & KPIs',
    icon: <Target className="w-5 h-5" />,
    content: (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 border border-stone-200 rounded-xl">
            <h4 className="font-bold text-stone-900 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-600" /> Primary Goal
            </h4>
            <p className="text-sm text-stone-600">Drive a 25% increase in direct-to-consumer sales within the first 6 months.</p>
          </div>
          <div className="p-4 border border-stone-200 rounded-xl">
            <h4 className="font-bold text-stone-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-600" /> Key Metrics
            </h4>
            <ul className="text-xs text-stone-600 mt-2 space-y-1">
              <li>• App Installs: Target 50,000 in Year 1</li>
              <li>• Retention: 30% Day-30 Retention Rate</li>
              <li>• AOV: Increase Average Order Value by 15% via upselling</li>
            </ul>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'features',
    title: '3. Feature Set',
    icon: <Smartphone className="w-5 h-5" />,
    content: (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
        {[
          { t: 'Smart Catalog', d: 'Categories with high-res imagery and Swahili/English descriptions.' },
          { t: 'One-Tap Mobile Money', d: 'Direct integration with M-Pesa, Tigo Pesa, and Airtel Money.' },
          { t: 'Loyalty "Chakula" Points', d: 'Earn points on every order to redeem for free meals or spices.' },
          { t: 'Live Order Tracking', d: 'Real-time GPS tracking of delivery riders from kitchen to doorstep.' },
          { t: 'Recipe Hub', d: 'Exclusive cooking tips and recipes using Elly Lyimo products.' },
          { t: 'WhatsApp Support', d: 'Floating button for instant customer service via WhatsApp.' }
        ].map((f, i) => (
          <div key={i} className="flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            <div>
              <p className="font-bold text-sm">{f.t}</p>
              <p className="text-xs text-stone-500">{f.d}</p>
            </div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 'design',
    title: '4. UX/UI Strategy',
    icon: <Layout className="w-5 h-5" />,
    content: (
      <div className="space-y-4">
        <p className="text-stone-700 italic">"Warm Organic meets Modern Utility"</p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-stone-200 text-stone-700 rounded-full text-xs">#F5F5F0 Background</span>
          <span className="px-3 py-1 bg-emerald-800 text-white rounded-full text-xs">#064E3B Primary Green</span>
          <span className="px-3 py-1 bg-amber-500 text-white rounded-full text-xs">#F59E0B Accent Gold</span>
        </div>
        <div className="p-4 bg-white border border-stone-200 rounded-2xl shadow-sm">
          <h4 className="font-bold text-sm mb-2">Home Screen Wireframe Concept</h4>
          <div className="aspect-video bg-stone-50 rounded-lg border-2 border-dashed border-stone-200 flex items-center justify-center text-stone-400 text-xs text-center p-4">
            Hero Slider (New Arrivals) <br/>
            Quick Categories (Spices, Meals, Kits) <br/>
            "Trending in Dar" Section <br/>
            Bottom Nav: Home, Shop, Recipes, Profile
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'content',
    title: '5. Content Strategy',
    icon: <Utensils className="w-5 h-5" />,
    content: (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <h4 className="font-bold text-stone-900">Visual Assets</h4>
            <ul className="text-sm text-stone-600 space-y-1 list-disc list-inside">
              <li>High-quality 4K product photography.</li>
              <li>Short-form "How-to" videos (15-30s) for recipes.</li>
              <li>Behind-the-scenes content showing local sourcing.</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-stone-900">Copywriting</h4>
            <ul className="text-sm text-stone-600 space-y-1 list-disc list-inside">
              <li>Descriptions optimized for both Swahili and English.</li>
              <li>Focus on health benefits and "Mama's Kitchen" nostalgia.</li>
              <li>Clear nutritional info for health-conscious urbanites.</li>
            </ul>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'conversion',
    title: '6. Conversion Optimization',
    icon: <Zap className="w-5 h-5" />,
    content: (
      <div className="space-y-4">
        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
          <h4 className="font-bold text-emerald-900 mb-2">Frictionless Checkout</h4>
          <p className="text-sm text-emerald-800">Minimize steps to purchase. Guest checkout enabled. Auto-save mobile money numbers for future use.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 border border-stone-200 rounded-xl">
            <h4 className="font-bold text-sm">Social Proof</h4>
            <p className="text-xs text-stone-500 mt-1">Display "Verified Buyer" reviews and "Best Seller" badges prominently.</p>
          </div>
          <div className="p-4 border border-stone-200 rounded-xl">
            <h4 className="font-bold text-sm">Urgency & Scarcity</h4>
            <p className="text-xs text-stone-500 mt-1">"Limited Stock" alerts and countdown timers for daily flash sales.</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'technical',
    title: '7. Technical Stack',
    icon: <Settings className="w-5 h-5" />,
    content: (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-stone-900 text-stone-100 rounded-xl">
            <h4 className="font-bold text-amber-400 mb-2 flex items-center gap-2">
              <Smartphone className="w-4 h-4" /> Development
            </h4>
            <p className="text-sm">React Native or Flutter for cross-platform efficiency. Native performance for both iOS and Android.</p>
          </div>
          <div className="p-4 bg-stone-900 text-stone-100 rounded-xl">
            <h4 className="font-bold text-amber-400 mb-2 flex items-center gap-2">
              <CreditCard className="w-4 h-4" /> Payments
            </h4>
            <p className="text-sm">Integration with Selcom or DPO Group for seamless Mobile Money (M-Pesa, Tigo Pesa) and Card payments.</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-stone-500 text-xs">
          <Zap className="w-3 h-3" /> Offline Mode: Enabled for catalog browsing in low-connectivity areas.
        </div>
      </div>
    )
  },
  {
    id: 'marketing',
    title: '8. Growth Strategy',
    icon: <TrendingUp className="w-5 h-5" />,
    content: (
      <div className="space-y-4">
        <div className="border-l-4 border-emerald-600 pl-4 py-2">
          <h4 className="font-bold text-stone-900">Phase 1: Pre-Launch (Weeks 1-4)</h4>
          <p className="text-sm text-stone-600">Teaser campaigns on Instagram/TikTok. "Early Bird" sign-up list for a 20% discount code.</p>
        </div>
        <div className="border-l-4 border-emerald-600 pl-4 py-2">
          <h4 className="font-bold text-stone-900">Phase 2: Launch (Month 1)</h4>
          <p className="text-sm text-stone-600">Influencer partnerships with Tanzanian food bloggers. Referral program: "Invite a friend, get TZS 5,000 off".</p>
        </div>
        <div className="border-l-4 border-emerald-600 pl-4 py-2">
          <h4 className="font-bold text-stone-900">Phase 3: Retention (Ongoing)</h4>
          <p className="text-sm text-stone-600">Weekly push notifications for "Friday Feast" deals. Personalized recipe suggestions based on purchase history.</p>
        </div>
      </div>
    )
  }
];

const Timeline = () => (
  <div className="mt-12 p-8 bg-emerald-900 text-white rounded-3xl">
    <h2 className="text-2xl font-serif italic mb-8">Implementation Roadmap</h2>
    <div className="space-y-6">
      {[
        { week: 'W1-2', task: 'Discovery & UX Design', status: 'Planning' },
        { week: 'W3-6', task: 'MVP Development (Catalog & Auth)', status: 'Build' },
        { week: 'W7-10', task: 'Payment & Logistics Integration', status: 'Build' },
        { week: 'W11-12', task: 'Beta Testing & Quality Assurance', status: 'Test' },
        { week: 'W13', task: 'Grand Launch & Marketing Blitz', status: 'Launch' }
      ].map((item, i) => (
        <div key={i} className="flex items-center justify-between border-b border-emerald-800 pb-4">
          <div className="flex items-center gap-4">
            <span className="text-emerald-400 font-mono text-sm">{item.week}</span>
            <span className="font-medium">{item.task}</span>
          </div>
          <span className="text-[10px] uppercase tracking-widest bg-emerald-800 px-2 py-1 rounded">{item.status}</span>
        </div>
      ))}
    </div>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState(sections[0].id);

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-stone-900 font-sans selection:bg-emerald-200">
      {/* Header */}
      <header className="px-6 py-12 md:px-12 md:py-20 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[1px] bg-stone-400"></span>
              <span className="text-xs uppercase tracking-[0.2em] font-medium text-stone-500">Digital Strategy Document</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif italic leading-tight text-emerald-900">
              Elly Lyimo Group <br/>
              <span className="text-stone-900 not-italic font-sans font-bold tracking-tighter">Mobile App Plan</span>
            </h1>
            <p className="mt-6 text-lg text-stone-600 leading-relaxed">
              A comprehensive roadmap to increase customer engagement, drive sales, and build brand loyalty in the Tanzanian food market.
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2">
            <div className="flex items-center gap-2 px-4 py-2 bg-white border border-stone-200 rounded-full shadow-sm">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium">Dar es Salaam, TZ</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white border border-stone-200 rounded-full shadow-sm">
              <Languages className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium">Swahili & English</span>
            </div>
          </div>
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="px-6 md:px-12 max-w-7xl mx-auto pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-4 space-y-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveTab(section.id)}
                className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-300 ${
                  activeTab === section.id 
                    ? 'bg-emerald-900 text-white shadow-lg shadow-emerald-900/20' 
                    : 'bg-white text-stone-500 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`${activeTab === section.id ? 'text-emerald-400' : 'text-stone-400'}`}>
                    {section.icon}
                  </div>
                  <span className="font-medium text-sm">{section.title}</span>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform ${activeTab === section.id ? 'rotate-90' : ''}`} />
              </button>
            ))}
          </aside>

          {/* Content Area */}
          <div className="lg:col-span-8 min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-stone-100 h-full"
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-emerald-50 text-emerald-700 rounded-2xl">
                    {sections.find(s => s.id === activeTab)?.icon}
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight">
                    {sections.find(s => s.id === activeTab)?.title.split('. ')[1]}
                  </h2>
                </div>
                
                <div className="prose prose-stone max-w-none">
                  {sections.find(s => s.id === activeTab)?.content}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Roadmap */}
        <Timeline />

        {/* Footer CTA */}
        <footer className="mt-24 text-center">
          <div className="inline-flex flex-col items-center gap-6">
            <p className="text-stone-500 text-sm uppercase tracking-[0.3em]">Ready to begin?</p>
            <a 
              href="https://wa.me/255000000000" 
              target="_blank" 
              className="group flex items-center gap-4 px-8 py-4 bg-emerald-900 text-white rounded-full hover:bg-emerald-800 transition-all shadow-xl shadow-emerald-900/20"
            >
              <MessageCircle className="w-6 h-6" />
              <span className="text-lg font-bold">Contact Development Team</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
