import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Home,
  Calculator,
  TrendingUp,
  Wrench,
  Truck,
  Calendar,
  DollarSign,
  School,
  ShieldCheck,
  TreeDeciduous,
  ShoppingBag,
  Sparkles,
  ArrowRight,
  Minus,
  Plus,
  Info,
  Star,
  Users,
  Car,
} from 'lucide-react';
import PropertyTools from '../components/PropertyTools';

// Neighborhood data simulation
const neighborhoods: Record<string, {
  name: string;
  avgPrice: number;
  priceChange: number;
  schools: number;
  crime: 'Low' | 'Medium' | 'High';
  walkScore: number;
  transit: number;
  restaurants: number;
  parks: number;
}> = {
  'downtown': { name: 'Downtown Dallas', avgPrice: 450000, priceChange: 12, schools: 8, crime: 'Medium', walkScore: 85, transit: 78, restaurants: 150, parks: 12 },
  'uptown': { name: 'Uptown', avgPrice: 520000, priceChange: 15, schools: 6, crime: 'Low', walkScore: 88, transit: 82, restaurants: 200, parks: 8 },
  'oak-lawn': { name: 'Oak Lawn', avgPrice: 380000, priceChange: 8, schools: 7, crime: 'Low', walkScore: 75, transit: 65, restaurants: 120, parks: 15 },
  'deep-ellum': { name: 'Deep Ellum', avgPrice: 320000, priceChange: 18, schools: 4, crime: 'Medium', walkScore: 82, transit: 70, restaurants: 180, parks: 5 },
  'lakewood': { name: 'Lakewood', avgPrice: 480000, priceChange: 10, schools: 9, crime: 'Low', walkScore: 65, transit: 45, restaurants: 80, parks: 20 },
  'bishop-arts': { name: 'Bishop Arts', avgPrice: 350000, priceChange: 14, schools: 5, crime: 'Medium', walkScore: 78, transit: 60, restaurants: 90, parks: 10 },
  'preston-hollow': { name: 'Preston Hollow', avgPrice: 850000, priceChange: 6, schools: 10, crime: 'Low', walkScore: 35, transit: 25, restaurants: 40, parks: 25 },
  'highland-park': { name: 'Highland Park', avgPrice: 1200000, priceChange: 5, schools: 10, crime: 'Low', walkScore: 45, transit: 30, restaurants: 60, parks: 18 },
};

// Repair items
const repairItems = [
  { id: 'roof', label: 'Roof Repair/Replace', icon: '🏠', cost: { minor: 2000, major: 15000 } },
  { id: 'hvac', label: 'HVAC System', icon: '❄️', cost: { minor: 500, major: 8000 } },
  { id: 'plumbing', label: 'Plumbing Issues', icon: '🚿', cost: { minor: 300, major: 5000 } },
  { id: 'electrical', label: 'Electrical Work', icon: '⚡', cost: { minor: 400, major: 6000 } },
  { id: 'foundation', label: 'Foundation', icon: '🧱', cost: { minor: 3000, major: 25000 } },
  { id: 'windows', label: 'Windows/Doors', icon: '🪟', cost: { minor: 500, major: 8000 } },
  { id: 'kitchen', label: 'Kitchen Update', icon: '🍳', cost: { minor: 2000, major: 20000 } },
  { id: 'bathroom', label: 'Bathroom Update', icon: '🛁', cost: { minor: 1500, major: 12000 } },
  { id: 'flooring', label: 'Flooring', icon: '🪵', cost: { minor: 1000, major: 8000 } },
  { id: 'paint', label: 'Paint/Walls', icon: '🎨', cost: { minor: 500, major: 3000 } },
  { id: 'landscape', label: 'Landscaping', icon: '🌳', cost: { minor: 500, major: 5000 } },
  { id: 'garage', label: 'Garage/Driveway', icon: '🚗', cost: { minor: 300, major: 4000 } },
];

export default function ToolsPage() {
  const [activeTab, setActiveTab] = useState<'estimator' | 'neighborhood' | 'repairs' | 'moving' | 'timeline' | 'property'>('estimator');
  
  // Estimator state
  const [sqft, setSqft] = useState(1800);
  const [beds, setBeds] = useState(3);
  const [baths, setBaths] = useState(2);
  const [condition, setCondition] = useState(3); // 1-5 scale
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('uptown');
  
  // Repairs state
  const [selectedRepairs, setSelectedRepairs] = useState<Record<string, 'none' | 'minor' | 'major'>>({});
  
  // Moving state
  const [moveDistance, setMoveDistance] = useState(50);
  const [homeSize, setHomeSize] = useState(3); // 1-5 bedrooms
  const [movingServices, setMovingServices] = useState<string[]>([]);
  
  // Timeline state
  const [urgency, setUrgency] = useState(2); // 1=ASAP, 2=1-3mo, 3=flexible
  const [situation, setSituation] = useState<string[]>([]);

  // Calculate estimated value
  const neighborhoodData = neighborhoods[selectedNeighborhood];
  const basePricePerSqft = neighborhoodData.avgPrice / 2000;
  const conditionMultiplier = 0.7 + (condition * 0.1);
  const bedsValue = beds * 15000;
  const bathsValue = baths * 10000;
  const estimatedValue = Math.round((sqft * basePricePerSqft * conditionMultiplier) + bedsValue + bathsValue);
  const cashOffer = Math.round(estimatedValue * 0.7);

  // Calculate repair costs
  const totalRepairCost = Object.entries(selectedRepairs).reduce((total, [id, severity]) => {
    if (severity === 'none') return total;
    const item = repairItems.find(r => r.id === id);
    if (!item) return total;
    return total + item.cost[severity];
  }, 0);

  // Calculate moving cost
  const baseMovingCost = homeSize * 800;
  const distanceCost = moveDistance * 3;
  const servicesCost = movingServices.length * 200;
  const totalMovingCost = baseMovingCost + distanceCost + servicesCost;

  const tabs = [
    { id: 'estimator', label: 'Property Value', icon: Calculator },
    { id: 'neighborhood', label: 'Neighborhood', icon: MapPin },
    { id: 'repairs', label: 'Repair Costs', icon: Wrench },
    { id: 'moving', label: 'Moving Cost', icon: Truck },
    { id: 'timeline', label: 'Timeline', icon: Calendar },
    { id: 'property', label: 'Property Tools', icon: Home },
  ];

  return (
    <main className="pt-20 lg:pt-24 min-h-screen bg-brand-darker grid-pattern noise">
      {/* Hero */}
      <section className="py-12 relative">
        <div className="absolute top-0 left-1/4 h-64 w-64 rounded-full bg-brand-purple/20 blur-[100px]" />
        <div className="absolute top-0 right-1/4 h-64 w-64 rounded-full bg-brand-cyan/20 blur-[100px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-4">
            <Sparkles className="h-4 w-4 text-brand-gold" />
            <span className="text-sm font-semibold text-gray-300">Interactive Tools</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Smart <span className="gradient-text">Home Tools</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            No typing needed! Use sliders, click options, and explore interactive tools 
            to understand your property value, neighborhood, and more.
          </p>
        </div>
      </section>

      {/* Tools Container */}
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-brand-purple to-brand-cyan text-white shadow-lg shadow-brand-purple/30'
                    : 'glass text-gray-400 hover:text-white'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Property Value Estimator */}
          {activeTab === 'estimator' && (
            <div className="glass rounded-3xl p-6 md:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Controls */}
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                      <Home className="h-5 w-5 text-brand-purple" />
                      Property Details
                    </h3>

                    {/* Square Footage Slider */}
                    <div className="mb-6">
                      <div className="flex justify-between mb-2">
                        <label className="text-sm text-gray-400">Square Footage</label>
                        <span className="text-white font-bold">{sqft.toLocaleString()} sq ft</span>
                      </div>
                      <input
                        type="range"
                        min="500"
                        max="5000"
                        step="100"
                        value={sqft}
                        onChange={(e) => setSqft(Number(e.target.value))}
                        className="w-full h-2 bg-brand-card rounded-lg appearance-none cursor-pointer accent-brand-purple"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>500</span>
                        <span>5,000</span>
                      </div>
                    </div>

                    {/* Beds & Baths */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <label className="text-sm text-gray-400 block mb-2">Bedrooms</label>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setBeds(Math.max(1, beds - 1))}
                            className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-card border border-brand-border text-white hover:border-brand-purple"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="text-2xl font-bold text-white w-8 text-center">{beds}</span>
                          <button
                            onClick={() => setBeds(Math.min(8, beds + 1))}
                            className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-card border border-brand-border text-white hover:border-brand-purple"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm text-gray-400 block mb-2">Bathrooms</label>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setBaths(Math.max(1, baths - 1))}
                            className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-card border border-brand-border text-white hover:border-brand-purple"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="text-2xl font-bold text-white w-8 text-center">{baths}</span>
                          <button
                            onClick={() => setBaths(Math.min(6, baths + 1))}
                            className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-card border border-brand-border text-white hover:border-brand-purple"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Condition */}
                    <div className="mb-6">
                      <label className="text-sm text-gray-400 block mb-3">Property Condition</label>
                      <div className="flex gap-2">
                        {[
                          { value: 1, label: 'Poor', emoji: '😟' },
                          { value: 2, label: 'Fair', emoji: '😐' },
                          { value: 3, label: 'Good', emoji: '🙂' },
                          { value: 4, label: 'Great', emoji: '😊' },
                          { value: 5, label: 'Excellent', emoji: '🤩' },
                        ].map((c) => (
                          <button
                            key={c.value}
                            onClick={() => setCondition(c.value)}
                            className={`flex-1 flex flex-col items-center gap-1 rounded-xl py-3 transition-all ${
                              condition === c.value
                                ? 'bg-gradient-to-br from-brand-purple to-brand-cyan text-white'
                                : 'bg-brand-card border border-brand-border text-gray-400 hover:border-brand-purple'
                            }`}
                          >
                            <span className="text-2xl">{c.emoji}</span>
                            <span className="text-xs font-medium">{c.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Neighborhood */}
                    <div>
                      <label className="text-sm text-gray-400 block mb-3">Select Neighborhood</label>
                      <div className="grid grid-cols-2 gap-2">
                        {Object.entries(neighborhoods).map(([key, data]) => (
                          <button
                            key={key}
                            onClick={() => setSelectedNeighborhood(key)}
                            className={`flex items-center gap-2 rounded-xl px-3 py-2 text-left transition-all ${
                              selectedNeighborhood === key
                                ? 'bg-brand-purple/20 border border-brand-purple text-white'
                                : 'bg-brand-card border border-brand-border text-gray-400 hover:border-brand-purple'
                            }`}
                          >
                            <MapPin className="h-4 w-4 shrink-0" />
                            <span className="text-sm truncate">{data.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Results */}
                <div>
                  <div className="glass rounded-2xl p-6 mb-6 glow-purple">
                    <div className="text-center mb-6">
                      <p className="text-sm text-gray-400 uppercase tracking-wider mb-2">Estimated Market Value</p>
                      <p className="text-4xl font-black gradient-text">${estimatedValue.toLocaleString()}</p>
                      <p className="text-sm text-gray-500 mt-1">Based on {neighborhoodData.name} market</p>
                    </div>

                    <div className="border-t border-brand-border pt-6">
                      <div className="text-center">
                        <p className="text-sm text-brand-cyan uppercase tracking-wider mb-2">Potential Cash Offer</p>
                        <p className="text-3xl font-black text-brand-green">${cashOffer.toLocaleString()}</p>
                        <p className="text-xs text-gray-500 mt-1">~70% of market value (no fees/repairs)</p>
                      </div>
                    </div>
                  </div>

                  {/* Neighborhood Stats */}
                  <div className="glass rounded-2xl p-6">
                    <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-brand-green" />
                      {neighborhoodData.name} Stats
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-brand-card rounded-xl p-3">
                        <p className="text-xs text-gray-500">Avg Price</p>
                        <p className="font-bold text-white">${(neighborhoodData.avgPrice / 1000).toFixed(0)}K</p>
                      </div>
                      <div className="bg-brand-card rounded-xl p-3">
                        <p className="text-xs text-gray-500">YoY Change</p>
                        <p className="font-bold text-brand-green">+{neighborhoodData.priceChange}%</p>
                      </div>
                      <div className="bg-brand-card rounded-xl p-3">
                        <p className="text-xs text-gray-500">Walk Score</p>
                        <p className="font-bold text-white">{neighborhoodData.walkScore}</p>
                      </div>
                      <div className="bg-brand-card rounded-xl p-3">
                        <p className="text-xs text-gray-500">Crime Level</p>
                        <p className={`font-bold ${neighborhoodData.crime === 'Low' ? 'text-brand-green' : neighborhoodData.crime === 'Medium' ? 'text-brand-gold' : 'text-brand-red'}`}>
                          {neighborhoodData.crime}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Link
                    to="/assessment"
                    className="mt-6 w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-6 py-4 font-bold text-white hover:shadow-lg hover:shadow-brand-purple/30 transition-all"
                  >
                    Get Accurate AI Assessment
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Neighborhood Analyzer */}
          {activeTab === 'neighborhood' && (
            <div className="glass rounded-3xl p-6 md:p-10">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-brand-cyan" />
                Explore Neighborhoods
              </h3>

              {/* Map Simulation */}
              <div className="relative rounded-2xl bg-gradient-to-br from-brand-purple/10 to-brand-cyan/10 border border-brand-border p-4 mb-6 overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="h-full w-full" style={{
                    backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 25px, rgba(139,92,246,0.2) 25px, rgba(139,92,246,0.2) 26px),
                                       repeating-linear-gradient(90deg, transparent, transparent 25px, rgba(139,92,246,0.2) 25px, rgba(139,92,246,0.2) 26px)`,
                  }} />
                </div>
                <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {Object.entries(neighborhoods).map(([key, data]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedNeighborhood(key)}
                      className={`relative rounded-xl p-4 text-center transition-all ${
                        selectedNeighborhood === key
                          ? 'bg-gradient-to-br from-brand-purple to-brand-cyan text-white scale-105 shadow-lg'
                          : 'glass text-gray-400 hover:text-white hover:scale-102'
                      }`}
                    >
                      <MapPin className={`h-6 w-6 mx-auto mb-2 ${selectedNeighborhood === key ? 'text-white' : 'text-brand-purple'}`} />
                      <p className="font-semibold text-sm">{data.name}</p>
                      <p className={`text-xs mt-1 ${selectedNeighborhood === key ? 'text-white/70' : 'text-gray-500'}`}>
                        ${(data.avgPrice / 1000).toFixed(0)}K avg
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Neighborhood Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-bold text-white text-lg">{neighborhoodData.name}</h4>
                  
                  <div className="glass rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-gray-400 flex items-center gap-2">
                        <DollarSign className="h-4 w-4" /> Avg Home Price
                      </span>
                      <span className="font-bold text-white">${neighborhoodData.avgPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-gray-400 flex items-center gap-2">
                        <TrendingUp className="h-4 w-4" /> Price Change (YoY)
                      </span>
                      <span className="font-bold text-brand-green">+{neighborhoodData.priceChange}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4" /> Crime Level
                      </span>
                      <span className={`font-bold ${neighborhoodData.crime === 'Low' ? 'text-brand-green' : neighborhoodData.crime === 'Medium' ? 'text-brand-gold' : 'text-brand-red'}`}>
                        {neighborhoodData.crime}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-white text-lg">Lifestyle Scores</h4>
                  
                  {[
                    { label: 'Walk Score', value: neighborhoodData.walkScore, icon: Users },
                    { label: 'Transit Score', value: neighborhoodData.transit, icon: Car },
                    { label: 'Schools Nearby', value: neighborhoodData.schools, icon: School, max: 10 },
                    { label: 'Parks', value: neighborhoodData.parks, icon: TreeDeciduous, max: 25 },
                    { label: 'Restaurants', value: neighborhoodData.restaurants, icon: ShoppingBag, max: 200 },
                  ].map((item) => (
                    <div key={item.label} className="glass rounded-xl p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-400 flex items-center gap-2 text-sm">
                          <item.icon className="h-4 w-4" /> {item.label}
                        </span>
                        <span className="font-bold text-white">{item.value}{!item.max && '/100'}</span>
                      </div>
                      <div className="h-2 bg-brand-card rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-brand-purple to-brand-cyan rounded-full transition-all"
                          style={{ width: `${(item.value / (item.max || 100)) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Repair Cost Calculator */}
          {activeTab === 'repairs' && (
            <div className="glass rounded-3xl p-6 md:p-10">
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                <Wrench className="h-5 w-5 text-brand-gold" />
                Repair Cost Estimator
              </h3>
              <p className="text-gray-400 mb-6">Click to select issues - we'll calculate repair costs</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Repair Items */}
                <div className="space-y-3">
                  {repairItems.map((item) => {
                    const severity = selectedRepairs[item.id] || 'none';
                    return (
                      <div key={item.id} className="glass rounded-xl p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="flex items-center gap-2">
                            <span className="text-2xl">{item.icon}</span>
                            <span className="text-white font-medium">{item.label}</span>
                          </span>
                        </div>
                        <div className="flex gap-2">
                          {[
                            { value: 'none', label: 'No Issue', color: 'bg-brand-card border-brand-border' },
                            { value: 'minor', label: 'Minor', color: 'bg-brand-gold/20 border-brand-gold' },
                            { value: 'major', label: 'Major', color: 'bg-brand-red/20 border-brand-red' },
                          ].map((opt) => (
                            <button
                              key={opt.value}
                              onClick={() => setSelectedRepairs({ ...selectedRepairs, [item.id]: opt.value as any })}
                              className={`flex-1 rounded-lg py-2 px-3 text-xs font-semibold border transition-all ${
                                severity === opt.value
                                  ? opt.color + ' text-white'
                                  : 'bg-brand-card border-brand-border text-gray-500 hover:text-white'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                        {severity !== 'none' && (
                          <p className="text-xs text-gray-500 mt-2">
                            Est. cost: ${item.cost[severity as 'minor' | 'major'].toLocaleString()}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Summary */}
                <div className="lg:sticky lg:top-24">
                  <div className="glass rounded-2xl p-6 glow-purple">
                    <h4 className="font-bold text-white mb-4">Repair Summary</h4>
                    
                    {Object.entries(selectedRepairs).filter(([_, v]) => v !== 'none').length === 0 ? (
                      <p className="text-gray-400 text-center py-8">
                        Select any repair issues above
                      </p>
                    ) : (
                      <div className="space-y-2 mb-6">
                        {Object.entries(selectedRepairs)
                          .filter(([_, v]) => v !== 'none')
                          .map(([id, severity]) => {
                            const item = repairItems.find(r => r.id === id);
                            if (!item) return null;
                            return (
                              <div key={id} className="flex items-center justify-between text-sm">
                                <span className="text-gray-400">{item.icon} {item.label}</span>
                                <span className="text-white">${item.cost[severity as 'minor' | 'major'].toLocaleString()}</span>
                              </div>
                            );
                          })}
                      </div>
                    )}

                    <div className="border-t border-brand-border pt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-400">Total Repair Cost</span>
                        <span className="text-2xl font-black text-brand-red">${totalRepairCost.toLocaleString()}</span>
                      </div>
                      <p className="text-xs text-gray-500 mb-4">
                        With SmartHome AI, you don't pay this — we buy as-is!
                      </p>
                      <div className="p-3 rounded-xl bg-brand-green/10 border border-brand-green/30">
                        <p className="text-sm text-brand-green font-semibold">
                          💰 You save ${totalRepairCost.toLocaleString()} by selling to us
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Moving Cost Calculator */}
          {activeTab === 'moving' && (
            <div className="glass rounded-3xl p-6 md:p-10">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Truck className="h-5 w-5 text-brand-cyan" />
                Moving Cost Calculator
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-8">
                  {/* Distance */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm text-gray-400">Moving Distance</label>
                      <span className="text-white font-bold">{moveDistance} miles</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="500"
                      step="5"
                      value={moveDistance}
                      onChange={(e) => setMoveDistance(Number(e.target.value))}
                      className="w-full h-2 bg-brand-card rounded-lg appearance-none cursor-pointer accent-brand-cyan"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Local (5mi)</span>
                      <span>Long Distance (500mi)</span>
                    </div>
                  </div>

                  {/* Home Size */}
                  <div>
                    <label className="text-sm text-gray-400 block mb-3">Home Size</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((size) => (
                        <button
                          key={size}
                          onClick={() => setHomeSize(size)}
                          className={`flex-1 rounded-xl py-4 text-center transition-all ${
                            homeSize === size
                              ? 'bg-gradient-to-br from-brand-purple to-brand-cyan text-white'
                              : 'glass text-gray-400 hover:text-white'
                          }`}
                        >
                          <span className="text-2xl block mb-1">🏠</span>
                          <span className="text-sm font-semibold">{size} BR</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Services */}
                  <div>
                    <label className="text-sm text-gray-400 block mb-3">Additional Services</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'packing', label: '📦 Packing', desc: '+$200' },
                        { id: 'unpacking', label: '📤 Unpacking', desc: '+$200' },
                        { id: 'storage', label: '🗄️ Storage', desc: '+$200' },
                        { id: 'cleaning', label: '🧹 Cleaning', desc: '+$200' },
                        { id: 'piano', label: '🎹 Piano/Heavy', desc: '+$200' },
                        { id: 'insurance', label: '🛡️ Extra Insurance', desc: '+$200' },
                      ].map((service) => (
                        <button
                          key={service.id}
                          onClick={() => {
                            if (movingServices.includes(service.id)) {
                              setMovingServices(movingServices.filter(s => s !== service.id));
                            } else {
                              setMovingServices([...movingServices, service.id]);
                            }
                          }}
                          className={`flex items-center gap-2 rounded-xl px-3 py-3 text-left transition-all ${
                            movingServices.includes(service.id)
                              ? 'bg-brand-cyan/20 border border-brand-cyan text-white'
                              : 'glass text-gray-400 hover:text-white'
                          }`}
                        >
                          <span>{service.label}</span>
                          <span className="text-xs text-gray-500 ml-auto">{service.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Results */}
                <div>
                  <div className="glass rounded-2xl p-6 glow-cyan">
                    <h4 className="font-bold text-white mb-6">Moving Cost Breakdown</h4>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Base Cost ({homeSize} BR home)</span>
                        <span className="text-white">${baseMovingCost.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Distance ({moveDistance} miles)</span>
                        <span className="text-white">${distanceCost.toLocaleString()}</span>
                      </div>
                      {movingServices.length > 0 && (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Services ({movingServices.length})</span>
                          <span className="text-white">${servicesCost.toLocaleString()}</span>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-brand-border pt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Estimated Total</span>
                        <span className="text-3xl font-black gradient-text">${totalMovingCost.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-brand-purple/10 border border-brand-purple/30">
                    <p className="text-sm text-gray-300">
                      <Info className="h-4 w-4 inline mr-2 text-brand-purple" />
                      Sell your home fast with SmartHome AI and use the cash for moving expenses!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Timeline Planner */}
          {activeTab === 'timeline' && (
            <div className="glass rounded-3xl p-6 md:p-10">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-brand-pink" />
                Selling Timeline Planner
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-8">
                  {/* Urgency */}
                  <div>
                    <label className="text-sm text-gray-400 block mb-3">How Soon Do You Need to Sell?</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { value: 1, label: 'ASAP', desc: '5-14 days', emoji: '⚡' },
                        { value: 2, label: '1-3 Months', desc: 'Flexible', emoji: '📅' },
                        { value: 3, label: 'No Rush', desc: 'Exploring', emoji: '🌴' },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setUrgency(opt.value)}
                          className={`rounded-xl py-4 px-3 text-center transition-all ${
                            urgency === opt.value
                              ? 'bg-gradient-to-br from-brand-purple to-brand-cyan text-white'
                              : 'glass text-gray-400 hover:text-white'
                          }`}
                        >
                          <span className="text-3xl block mb-2">{opt.emoji}</span>
                          <span className="font-semibold block">{opt.label}</span>
                          <span className="text-xs opacity-70">{opt.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Situation */}
                  <div>
                    <label className="text-sm text-gray-400 block mb-3">What's Your Situation? (Select all that apply)</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'relocation', label: '✈️ Job Relocation' },
                        { id: 'divorce', label: '💔 Divorce' },
                        { id: 'inherited', label: '🏚️ Inherited Property' },
                        { id: 'foreclosure', label: '⚠️ Facing Foreclosure' },
                        { id: 'downsizing', label: '📦 Downsizing' },
                        { id: 'upgrading', label: '🏡 Upgrading' },
                        { id: 'landlord', label: '🔑 Tired Landlord' },
                        { id: 'repairs', label: '🔧 Can\'t Afford Repairs' },
                      ].map((sit) => (
                        <button
                          key={sit.id}
                          onClick={() => {
                            if (situation.includes(sit.id)) {
                              setSituation(situation.filter(s => s !== sit.id));
                            } else {
                              setSituation([...situation, sit.id]);
                            }
                          }}
                          className={`rounded-xl px-4 py-3 text-left transition-all ${
                            situation.includes(sit.id)
                              ? 'bg-brand-pink/20 border border-brand-pink text-white'
                              : 'glass text-gray-400 hover:text-white'
                          }`}
                        >
                          {sit.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Timeline Result */}
                <div>
                  <div className="glass rounded-2xl p-6 glow-purple">
                    <h4 className="font-bold text-white mb-4">Your Recommended Timeline</h4>

                    <div className="space-y-4">
                      {/* Timeline Visual */}
                      <div className="relative">
                        {[
                          { day: urgency === 1 ? 1 : urgency === 2 ? 7 : 14, label: 'Contact Us', icon: '📞' },
                          { day: urgency === 1 ? 2 : urgency === 2 ? 10 : 21, label: 'AI Assessment', icon: '🤖' },
                          { day: urgency === 1 ? 3 : urgency === 2 ? 14 : 30, label: 'Final Offer', icon: '💰' },
                          { day: urgency === 1 ? 5 : urgency === 2 ? 21 : 45, label: 'Close & Get Paid', icon: '🎉' },
                        ].map((step, i) => (
                          <div key={i} className="flex items-center gap-4 mb-4">
                            <div className="flex flex-col items-center">
                              <span className="text-2xl">{step.icon}</span>
                              {i < 3 && <div className="w-0.5 h-8 bg-gradient-to-b from-brand-purple to-brand-cyan mt-2" />}
                            </div>
                            <div className="flex-1 glass rounded-xl p-3">
                              <div className="flex items-center justify-between">
                                <span className="font-semibold text-white">{step.label}</span>
                                <span className="text-sm text-brand-cyan">Day {step.day}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 rounded-xl bg-brand-green/10 border border-brand-green/30">
                        <p className="text-sm text-brand-green font-semibold">
                          ✓ You could have cash in hand in as few as {urgency === 1 ? '5' : urgency === 2 ? '21' : '45'} days!
                        </p>
                      </div>
                    </div>
                  </div>

                  {situation.length > 0 && (
                    <div className="mt-4 p-4 rounded-xl bg-brand-purple/10 border border-brand-purple/30">
                      <p className="text-sm text-gray-300">
                        <Star className="h-4 w-4 inline mr-2 text-brand-gold" />
                        We've helped 500+ homeowners in similar situations. You're in good hands!
                      </p>
                    </div>
                  )}

                  <Link
                    to="/assessment"
                    className="mt-6 w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-6 py-4 font-bold text-white hover:shadow-lg hover:shadow-brand-purple/30 transition-all"
                  >
                    Start Your Assessment Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Property Tools */}
          {activeTab === 'property' && (
            <div className="glass rounded-3xl p-6 md:p-10">
              <PropertyTools />
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
