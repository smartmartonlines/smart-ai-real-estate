import { useState } from 'react';
import {
  MapPin,
  Ruler,
  DollarSign,
  Zap,
  Calculator,
  Navigation,
  Home,
  TrendingUp,
  Target,
  X,
} from 'lucide-react';

interface PropertyData {
  address: string;
  latitude: string;
  longitude: string;
  area: string;
  unit: 'sqft' | 'sqm';
  bedrooms: string;
  bathrooms: string;
  condition: string;
}

export default function PropertyTools() {
  const [activeTab, setActiveTab] = useState<'calculator' | 'location' | 'estimate'>('calculator');
  const [propertyData, setPropertyData] = useState<PropertyData>({
    address: '',
    latitude: '',
    longitude: '',
    area: '',
    unit: 'sqft',
    bedrooms: '',
    bathrooms: '',
    condition: 'fair',
  });
  const [estimatedValue, setEstimatedValue] = useState<number | null>(null);
  const [showMap, setShowMap] = useState(false);

  const calculateEstimate = () => {
    const area = parseFloat(propertyData.area) || 0;
    const bedrooms = parseInt(propertyData.bedrooms) || 2;
    const bathrooms = parseFloat(propertyData.bathrooms) || 1;

    if (area === 0) {
      alert('Please enter property area');
      return;
    }

    // Convert sqm to sqft if needed
    const sqft = propertyData.unit === 'sqm' ? area * 10.764 : area;

    // Base price calculation
    let basePrice = sqft * 150;
    
    // Adjust for bedrooms
    basePrice += bedrooms * 15000;
    
    // Adjust for bathrooms
    basePrice += bathrooms * 10000;

    // Condition multiplier
    const conditionMultipliers: Record<string, number> = {
      excellent: 1.3,
      good: 1.1,
      fair: 1.0,
      poor: 0.8,
    };

    const multiplier = conditionMultipliers[propertyData.condition] || 1.0;
    const finalEstimate = Math.round(basePrice * multiplier);

    setEstimatedValue(finalEstimate);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPropertyData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getMapUrl = () => {
    const { latitude, longitude, address } = propertyData;
    if (latitude && longitude) {
      return `https://www.google.com/maps?q=${latitude},${longitude}`;
    }
    if (address) {
      return `https://www.google.com/maps?q=${encodeURIComponent(address)}`;
    }
    return '';
  };

  const copyCoordinates = () => {
    const coords = `${propertyData.latitude}, ${propertyData.longitude}`;
    navigator.clipboard.writeText(coords);
    alert('Coordinates copied!');
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="space-y-6">
      {/* Tool Tabs */}
      <div className="flex gap-2 border-b border-brand-border">
        <button
          onClick={() => setActiveTab('calculator')}
          className={`flex items-center gap-2 px-4 py-3 font-medium text-sm border-b-2 transition-all ${
            activeTab === 'calculator'
              ? 'border-brand-purple text-white'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Calculator className="h-4 w-4" />
          Area Calculator
        </button>
        <button
          onClick={() => setActiveTab('location')}
          className={`flex items-center gap-2 px-4 py-3 font-medium text-sm border-b-2 transition-all ${
            activeTab === 'location'
              ? 'border-brand-purple text-white'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <MapPin className="h-4 w-4" />
          Location
        </button>
        <button
          onClick={() => setActiveTab('estimate')}
          className={`flex items-center gap-2 px-4 py-3 font-medium text-sm border-b-2 transition-all ${
            activeTab === 'estimate'
              ? 'border-brand-purple text-white'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <TrendingUp className="h-4 w-4" />
          Quick Estimate
        </button>
      </div>

      {/* Calculator Tab */}
      {activeTab === 'calculator' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Ruler className="h-5 w-5 text-brand-cyan" />
            Property Area Calculator
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Property Area</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  name="area"
                  value={propertyData.area}
                  onChange={handleInputChange}
                  placeholder="Enter area"
                  className="flex-1 rounded-lg bg-brand-card border border-brand-border px-3 py-2 text-white placeholder-gray-500 focus:border-brand-cyan outline-none"
                />
                <select
                  name="unit"
                  value={propertyData.unit}
                  onChange={handleInputChange}
                  className="rounded-lg bg-brand-card border border-brand-border px-3 py-2 text-white focus:border-brand-cyan outline-none"
                >
                  <option value="sqft">sq ft</option>
                  <option value="sqm">sq m</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Condition</label>
              <select
                name="condition"
                value={propertyData.condition}
                onChange={handleInputChange}
                className="w-full rounded-lg bg-brand-card border border-brand-border px-3 py-2 text-white focus:border-brand-cyan outline-none"
              >
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="poor">Poor</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Bedrooms</label>
              <input
                type="number"
                name="bedrooms"
                value={propertyData.bedrooms}
                onChange={handleInputChange}
                placeholder="0"
                className="w-full rounded-lg bg-brand-card border border-brand-border px-3 py-2 text-white placeholder-gray-500 focus:border-brand-cyan outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Bathrooms</label>
              <input
                type="number"
                step="0.5"
                name="bathrooms"
                value={propertyData.bathrooms}
                onChange={handleInputChange}
                placeholder="0"
                className="w-full rounded-lg bg-brand-card border border-brand-border px-3 py-2 text-white placeholder-gray-500 focus:border-brand-cyan outline-none"
              />
            </div>
          </div>
          <button
            onClick={calculateEstimate}
            className="w-full rounded-lg bg-gradient-to-r from-brand-purple to-brand-cyan px-4 py-3 font-bold text-white hover:shadow-lg hover:shadow-brand-purple/50 transition-all"
          >
            <Zap className="inline h-4 w-4 mr-2" />
            Calculate Estimate
          </button>
          {estimatedValue && (
            <div className="p-4 rounded-xl bg-brand-green/10 border border-brand-green/30">
              <p className="text-sm text-gray-400 mb-1">Estimated Property Value</p>
              <p className="text-3xl font-black text-brand-green">
                {formatCurrency(estimatedValue)}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                *This is an AI estimate and may vary based on market conditions
              </p>
            </div>
          )}
        </div>
      )}

      {/* Location Tab */}
      {activeTab === 'location' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Navigation className="h-5 w-5 text-brand-cyan" />
            Property Location
          </h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Address</label>
              <input
                type="text"
                name="address"
                value={propertyData.address}
                onChange={handleInputChange}
                placeholder="Enter property address"
                className="w-full rounded-lg bg-brand-card border border-brand-border px-3 py-2 text-white placeholder-gray-500 focus:border-brand-cyan outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Latitude</label>
                <input
                  type="text"
                  name="latitude"
                  value={propertyData.latitude}
                  onChange={handleInputChange}
                  placeholder="e.g., 40.7128"
                  className="w-full rounded-lg bg-brand-card border border-brand-border px-3 py-2 text-white placeholder-gray-500 focus:border-brand-cyan outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Longitude</label>
                <input
                  type="text"
                  name="longitude"
                  value={propertyData.longitude}
                  onChange={handleInputChange}
                  placeholder="e.g., -74.0060"
                  className="w-full rounded-lg bg-brand-card border border-brand-border px-3 py-2 text-white placeholder-gray-500 focus:border-brand-cyan outline-none"
                />
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            {getMapUrl() && (
              <>
                <a
                  href={getMapUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-lg bg-gradient-to-r from-brand-purple to-brand-cyan px-4 py-2 font-bold text-white hover:shadow-lg transition-all text-center flex items-center justify-center gap-2"
                >
                  <MapPin className="h-4 w-4" />
                  View on Google Maps
                </a>
                {propertyData.latitude && propertyData.longitude && (
                  <button
                    onClick={copyCoordinates}
                    className="rounded-lg bg-brand-card border border-brand-border px-4 py-2 text-white hover:border-brand-cyan transition-all"
                  >
                    Copy Coords
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* Estimate Tab */}
      {activeTab === 'estimate' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-brand-cyan" />
            Quick Valuation
          </h3>
          <div className="p-4 rounded-xl bg-brand-card border border-brand-border">
            <p className="text-gray-400 mb-4">
              Fill in the calculator tab with your property details to get an instant estimate.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Home className="h-4 w-4 text-brand-cyan" />
                <span className="text-gray-400">Property area: <span className="text-white font-semibold">{propertyData.area || '—'} {propertyData.unit}</span></span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Target className="h-4 w-4 text-brand-cyan" />
                <span className="text-gray-400">Condition: <span className="text-white font-semibold capitalize">{propertyData.condition}</span></span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('calculator')}
            className="w-full rounded-lg bg-brand-purple px-4 py-2 font-bold text-white hover:bg-brand-purple/80 transition-all"
          >
            Go to Calculator
          </button>
        </div>
      )}
    </div>
  );
}
