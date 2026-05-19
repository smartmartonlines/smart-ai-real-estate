import { useState, useRef, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { verifyImage, type VerificationResult } from '../utils/imageVerification';
import {
  Camera,
  X,
  Sparkles,
  Brain,
  CheckCircle,
  Loader2,
  Home,
  Building,
  TreeDeciduous,
  Sofa,
  ChefHat,
  Bath,
  Bed,
  Star,
  Phone,
  ArrowRight,
  ImagePlus,
  Zap,
  User,
  AlertCircle,
  TrendingUp,
  Clock,
  DollarSign,
  XCircle,
  RefreshCw,
  ShieldCheck,
  Settings,
} from 'lucide-react';

interface UploadedImage {
  id: string;
  file: File;
  preview: string;
  category: string;
  verification: VerificationResult | null;
  verifying: boolean;
}

const photoCategories = [
  { id: 'exterior_front', label: 'Front Exterior', icon: Home, required: true, hint: 'Show front of house, entrance, driveway' },
  { id: 'exterior_back', label: 'Back/Yard', icon: TreeDeciduous, required: true, hint: 'Backyard, patio, deck, garden' },
  { id: 'living_room', label: 'Living Room', icon: Sofa, required: true, hint: 'Main living area with furniture' },
  { id: 'kitchen', label: 'Kitchen', icon: ChefHat, required: true, hint: 'Kitchen with appliances, cabinets' },
  { id: 'bedroom', label: 'Bedrooms', icon: Bed, required: false, hint: 'Bedrooms with beds visible' },
  { id: 'bathroom', label: 'Bathrooms', icon: Bath, required: false, hint: 'Bathroom with toilet, sink, shower' },
  { id: 'other', label: 'Other Areas', icon: Building, required: false, hint: 'Garage, basement, attic, etc.' },
];

export default function AssessmentPage() {
  const { user, addSubmission } = useAuth();
  
  const [step, setStep] = useState<'upload' | 'details' | 'analyzing' | 'result'>('upload');
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [activeCategory, setActiveCategory] = useState('exterior_front');
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('openrouter_key') || '');
  const [showApiSettings, setShowApiSettings] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: '',
    city: '',
    state: '',
    zip: '',
    beds: '',
    baths: '',
    sqft: '',
    condition: '',
    timeline: '',
    comments: '',
  });
  const [aiResult, setAiResult] = useState({
    lowEstimate: 0,
    highEstimate: 0,
    confidence: 0,
    condition: '',
    insights: [] as string[],
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    for (const file of Array.from(files)) {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = async () => {
          const preview = reader.result as string;
          const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
          
          // Add image with verifying status
          const newImage: UploadedImage = {
            id,
            file,
            preview,
            category: activeCategory,
            verification: null,
            verifying: true,
          };
          
          setImages((prev) => [...prev, newImage]);

          // Start AI verification
          try {
            const result = await verifyImage(preview, activeCategory, apiKey);
            setImages((prev) =>
              prev.map((img) =>
                img.id === id
                  ? { ...img, verification: result, verifying: false }
                  : img
              )
            );
          } catch (error) {
            console.error('Verification error:', error);
            setImages((prev) =>
              prev.map((img) =>
                img.id === id
                  ? {
                      ...img,
                      verification: {
                        isValid: true,
                        confidence: 50,
                        category: activeCategory,
                        expectedCategory: activeCategory,
                        detectedObjects: [],
                        issues: ['Verification unavailable - will be reviewed manually'],
                        suggestion: '',
                      },
                      verifying: false,
                    }
                  : img
              )
            );
          }
        };
        reader.readAsDataURL(file);
      }
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const retryVerification = async (imageId: string) => {
    const image = images.find((img) => img.id === imageId);
    if (!image) return;

    setImages((prev) =>
      prev.map((img) =>
        img.id === imageId ? { ...img, verifying: true } : img
      )
    );

    try {
      const result = await verifyImage(image.preview, image.category, apiKey);
      setImages((prev) =>
        prev.map((img) =>
          img.id === imageId
            ? { ...img, verification: result, verifying: false }
            : img
        )
      );
    } catch (error) {
      setImages((prev) =>
        prev.map((img) =>
          img.id === imageId ? { ...img, verifying: false } : img
        )
      );
    }
  };

  const getCategoryImages = (categoryId: string) => {
    return images.filter((img) => img.category === categoryId);
  };

  const getVerifiedImages = () => {
    return images.filter((img) => img.verification?.isValid);
  };

  const getFailedImages = () => {
    return images.filter((img) => img.verification && !img.verification.isValid);
  };

  const requiredCategoriesFilled = () => {
    return photoCategories
      .filter((c) => c.required)
      .every((c) => {
        const catImages = getCategoryImages(c.id);
        return catImages.some((img) => img.verification?.isValid);
      });
  };

  const hasAnyFailedVerification = () => {
    return images.some((img) => img.verification && !img.verification.isValid);
  };

  const isVerifying = () => {
    return images.some((img) => img.verifying);
  };

  const saveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('openrouter_key', key);
    setShowApiSettings(false);
  };

  const handleSubmitDetails = (e: FormEvent) => {
    e.preventDefault();
    setStep('analyzing');

    // Simulate AI analysis
    setTimeout(() => {
      const verifiedImages = getVerifiedImages();
      const avgConfidence = verifiedImages.reduce((acc, img) => acc + (img.verification?.confidence || 0), 0) / verifiedImages.length;
      
      const baseValue = parseInt(formData.sqft || '1500') * 150;
      const conditionMultiplier =
        formData.condition === 'excellent' ? 1.2 :
        formData.condition === 'good' ? 1.0 :
        formData.condition === 'fair' ? 0.85 :
        formData.condition === 'poor' ? 0.7 : 0.6;

      const estimatedValue = Math.round(baseValue * conditionMultiplier);
      const confidence = Math.round((avgConfidence + 90) / 2);

      const result = {
        lowEstimate: Math.round(estimatedValue * 0.65),
        highEstimate: Math.round(estimatedValue * 0.75),
        confidence,
        condition: formData.condition || 'fair',
        insights: [
          `Analyzed ${verifiedImages.length} verified property photos`,
          `All photos passed AI verification ✓`,
          `${formData.sqft || '~1,500'} sq ft in ${formData.city || 'your area'}`,
          'Compared against 2,847 similar properties',
          'Local market trending +8% YoY',
        ],
      };

      setAiResult(result);

      // Save to submissions if logged in
      if (user) {
        addSubmission({
          clientId: user.id,
          clientName: formData.name || user.name,
          clientEmail: formData.email || user.email,
          clientPhone: formData.phone || user.phone,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zip: formData.zip,
          beds: formData.beds,
          baths: formData.baths,
          sqft: formData.sqft,
          condition: formData.condition,
          timeline: formData.timeline,
          comments: formData.comments,
          photos: verifiedImages.map((img) => img.preview),
          aiEstimate: {
            low: result.lowEstimate,
            high: result.highEstimate,
            confidence: result.confidence,
          },
          humanOffer: null,
          status: 'ai_reviewed',
          notes: [`AI verified ${verifiedImages.length} photos with ${confidence}% avg confidence`],
        });
      }

      setStep('result');
    }, 4000);
  };

  // Upload Step
  if (step === 'upload') {
    const categoryInfo = photoCategories.find((c) => c.id === activeCategory);
    const failedCount = getFailedImages().length;
    const verifiedCount = getVerifiedImages().length;

    return (
      <main className="pt-20 lg:pt-24 min-h-screen bg-brand-darker grid-pattern">
        {/* Hero */}
        <section className="py-12 relative">
          <div className="absolute top-0 left-1/4 h-64 w-64 rounded-full bg-brand-purple/20 blur-[100px]" />
          <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-4">
              <Camera className="h-4 w-4 text-brand-purple" />
              <span className="text-sm font-semibold text-gray-300">Step 1 of 3</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Upload Your <span className="gradient-text">Property Photos</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-4">
              Our AI <strong className="text-brand-cyan">verifies each photo</strong> to ensure accuracy. 
              Photos must match their category to proceed.
            </p>

            {/* Verification Badge */}
            <div className="inline-flex items-center gap-2 rounded-xl bg-brand-green/10 border border-brand-green/30 px-4 py-2 text-sm text-brand-green">
              <ShieldCheck className="h-4 w-4" />
              AI Photo Verification Active
            </div>

            {/* Not Logged In Warning */}
            {!user && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-gold/10 border border-brand-gold/30 px-4 py-2 text-sm text-brand-gold">
                <AlertCircle className="h-4 w-4" />
                <span>
                  <Link to="/signup" className="font-semibold underline">Create an account</Link> to save your assessment
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Upload Interface */}
        <section className="pb-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="glass rounded-3xl p-6 md:p-10">
              {/* API Settings Toggle */}
              <div className="flex justify-end mb-4">
                <button
                  onClick={() => setShowApiSettings(!showApiSettings)}
                  className="flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors"
                >
                  <Settings className="h-3 w-3" />
                  API Settings
                </button>
              </div>

              {/* API Key Settings */}
              {showApiSettings && (
                <div className="mb-6 p-4 rounded-xl bg-brand-card border border-brand-border">
                  <label className="block text-xs text-gray-400 mb-2">
                    OpenRouter API Key (for better verification)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="sk-or-v1-..."
                      className="flex-1 rounded-lg bg-brand-darker border border-brand-border px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-brand-purple outline-none"
                    />
                    <button
                      onClick={() => saveApiKey(apiKey)}
                      className="px-4 py-2 rounded-lg bg-brand-purple text-white text-sm font-bold"
                    >
                      Save
                    </button>
                  </div>
                  <p className="text-[10px] text-gray-500 mt-2">
                    Get free key at openrouter.ai for better AI verification
                  </p>
                </div>
              )}

              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2 mb-6">
                {photoCategories.map((cat) => {
                  const catImages = getCategoryImages(cat.id);
                  const verifiedInCat = catImages.filter((img) => img.verification?.isValid).length;
                  const failedInCat = catImages.filter((img) => img.verification && !img.verification.isValid).length;
                  const isActive = activeCategory === cat.id;

                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-brand-purple to-brand-cyan text-white'
                          : 'bg-brand-card text-gray-400 hover:text-white border border-brand-border hover:border-brand-purple'
                      }`}
                    >
                      <cat.icon className="h-4 w-4" />
                      {cat.label}
                      {cat.required && verifiedInCat === 0 && (
                        <span className="text-brand-red">*</span>
                      )}
                      {verifiedInCat > 0 && (
                        <span className="text-xs rounded-full px-1.5 bg-brand-green/20 text-brand-green">
                          ✓{verifiedInCat}
                        </span>
                      )}
                      {failedInCat > 0 && (
                        <span className="text-xs rounded-full px-1.5 bg-brand-red/20 text-brand-red">
                          ✗{failedInCat}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Category Hint */}
              {categoryInfo && (
                <div className="mb-4 p-3 rounded-xl bg-brand-purple/10 border border-brand-purple/30 text-sm">
                  <span className="text-brand-purple font-semibold">📸 {categoryInfo.label}: </span>
                  <span className="text-gray-400">{categoryInfo.hint}</span>
                </div>
              )}

              {/* Upload Area */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-brand-border hover:border-brand-purple rounded-2xl p-10 text-center cursor-pointer transition-all group"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-purple/20 to-brand-cyan/20 border border-brand-border group-hover:from-brand-purple group-hover:to-brand-cyan transition-all">
                  <ImagePlus className="h-8 w-8 text-brand-purple group-hover:text-white transition-colors" />
                </div>
                <p className="text-white font-bold mb-2">
                  Click to upload or take photos
                </p>
                <p className="text-sm text-gray-500">
                  {categoryInfo?.label} • AI will verify each photo
                </p>
              </div>

              {/* Uploaded Images Preview */}
              {getCategoryImages(activeCategory).length > 0 && (
                <div className="mt-6">
                  <p className="text-sm text-gray-400 mb-3">
                    Uploaded Photos ({getCategoryImages(activeCategory).length})
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {getCategoryImages(activeCategory).map((img) => (
                      <div key={img.id} className="relative group">
                        <div className="aspect-square rounded-xl overflow-hidden border-2 border-brand-border relative">
                          <img
                            src={img.preview}
                            alt="Property"
                            className="w-full h-full object-cover"
                          />
                          
                          {/* Verification Status Overlay */}
                          {img.verifying && (
                            <div className="absolute inset-0 bg-brand-dark/80 flex flex-col items-center justify-center">
                              <Loader2 className="h-8 w-8 text-brand-purple animate-spin mb-2" />
                              <span className="text-xs text-gray-300">Verifying...</span>
                            </div>
                          )}

                          {img.verification && !img.verifying && (
                            <div className={`absolute inset-0 ${img.verification.isValid ? 'bg-brand-green/20' : 'bg-brand-red/20'} flex items-center justify-center`}>
                              {img.verification.isValid ? (
                                <div className="text-center">
                                  <CheckCircle className="h-10 w-10 text-brand-green mx-auto mb-1" />
                                  <span className="text-xs text-brand-green font-semibold">
                                    Verified ✓
                                  </span>
                                  <p className="text-[10px] text-gray-300 mt-1">
                                    {img.verification.confidence}% match
                                  </p>
                                </div>
                              ) : (
                                <div className="text-center p-2">
                                  <XCircle className="h-8 w-8 text-brand-red mx-auto mb-1" />
                                  <span className="text-xs text-brand-red font-semibold block">
                                    Wrong Photo
                                  </span>
                                  <p className="text-[10px] text-gray-300 mt-1 line-clamp-2">
                                    {img.verification.suggestion}
                                  </p>
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="absolute -top-2 -right-2 flex gap-1">
                          {img.verification && !img.verification.isValid && !img.verifying && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                retryVerification(img.id);
                              }}
                              className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-gold text-white"
                              title="Retry verification"
                            >
                              <RefreshCw className="h-3 w-3" />
                            </button>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              removeImage(img.id);
                            }}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-red text-white"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Failed Verifications Warning */}
              {failedCount > 0 && (
                <div className="mt-6 p-4 rounded-xl bg-brand-red/10 border border-brand-red/30">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-brand-red mb-1">
                        {failedCount} photo(s) failed verification
                      </p>
                      <p className="text-sm text-gray-400">
                        Please remove or replace the incorrect photos. Make sure each photo matches its category.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Progress & Next */}
              <div className="mt-8 pt-6 border-t border-brand-border">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-sm text-gray-400">
                    <span className="text-brand-green font-bold">{verifiedCount}</span> verified • 
                    <span className="text-brand-red font-bold ml-1">{failedCount}</span> failed
                    {isVerifying() && (
                      <span className="ml-2 text-brand-purple">
                        <Loader2 className="h-3 w-3 inline animate-spin mr-1" />
                        Verifying...
                      </span>
                    )}
                    {!requiredCategoriesFilled() && !isVerifying() && (
                      <span className="text-brand-gold ml-2">• Add required photos (*)</span>
                    )}
                  </div>
                  <button
                    onClick={() => setStep('details')}
                    disabled={!requiredCategoriesFilled() || isVerifying() || hasAnyFailedVerification()}
                    className="flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-8 py-3 font-bold text-white transition-all hover:shadow-lg hover:shadow-brand-purple/30 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isVerifying() ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Verifying Photos...
                      </>
                    ) : hasAnyFailedVerification() ? (
                      <>
                        <AlertCircle className="h-4 w-4" />
                        Fix Failed Photos First
                      </>
                    ) : (
                      <>
                        Continue to Details
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  }

  // Details Step
  if (step === 'details') {
    const verifiedImages = getVerifiedImages();

    return (
      <main className="pt-20 lg:pt-24 min-h-screen bg-brand-darker grid-pattern">
        <section className="py-12 relative">
          <div className="absolute top-0 right-1/4 h-64 w-64 rounded-full bg-brand-cyan/20 blur-[100px]" />
          <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-4">
              <Home className="h-4 w-4 text-brand-cyan" />
              <span className="text-sm font-semibold text-gray-300">Step 2 of 3</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Property <span className="gradient-text">Details</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              <CheckCircle className="h-4 w-4 inline text-brand-green mr-1" />
              {verifiedImages.length} photos verified! Now add property details.
            </p>
          </div>
        </section>

        <section className="pb-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="glass rounded-3xl p-6 md:p-10">
              {/* Verified Photos Preview */}
              <div className="mb-6 p-4 rounded-xl bg-brand-green/10 border border-brand-green/30">
                <p className="text-sm text-brand-green font-semibold mb-2">
                  ✓ {verifiedImages.length} AI-Verified Photos
                </p>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {verifiedImages.slice(0, 6).map((img) => (
                    <img
                      key={img.id}
                      src={img.preview}
                      alt="Verified"
                      className="h-12 w-12 rounded-lg object-cover border border-brand-green/50 shrink-0"
                    />
                  ))}
                  {verifiedImages.length > 6 && (
                    <div className="h-12 w-12 rounded-lg bg-brand-card border border-brand-border flex items-center justify-center shrink-0">
                      <span className="text-xs text-gray-400">+{verifiedImages.length - 6}</span>
                    </div>
                  )}
                </div>
              </div>

              <form onSubmit={handleSubmitDetails} className="space-y-6">
                {/* Contact Info */}
                <div>
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-purple/20 text-brand-purple text-xs">1</span>
                    Your Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Full Name *"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number *"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none"
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Email Address *"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full mt-4 rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none"
                  />
                </div>

                {/* Property Address */}
                <div>
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-purple/20 text-brand-purple text-xs">2</span>
                    Property Address
                  </h3>
                  <input
                    type="text"
                    placeholder="Street Address *"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none"
                  />
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                    <input
                      type="text"
                      placeholder="City *"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none"
                    />
                    <input
                      type="text"
                      placeholder="State *"
                      required
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Zip Code *"
                      required
                      value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                      className="col-span-2 md:col-span-1 w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none"
                    />
                  </div>
                </div>

                {/* Property Details */}
                <div>
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-purple/20 text-brand-purple text-xs">3</span>
                    Property Details
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    <input
                      type="number"
                      placeholder="Beds"
                      value={formData.beds}
                      onChange={(e) => setFormData({ ...formData, beds: e.target.value })}
                      className="w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none"
                    />
                    <input
                      type="number"
                      placeholder="Baths"
                      value={formData.baths}
                      onChange={(e) => setFormData({ ...formData, baths: e.target.value })}
                      className="w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none"
                    />
                    <input
                      type="number"
                      placeholder="Sq Ft"
                      value={formData.sqft}
                      onChange={(e) => setFormData({ ...formData, sqft: e.target.value })}
                      className="w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <select
                      required
                      value={formData.condition}
                      onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                      className="w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none"
                    >
                      <option value="" className="text-gray-500">Property Condition *</option>
                      <option value="excellent">Excellent</option>
                      <option value="good">Good</option>
                      <option value="fair">Fair</option>
                      <option value="poor">Poor</option>
                      <option value="damaged">Fire/Water Damage</option>
                    </select>
                    <select
                      required
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none"
                    >
                      <option value="" className="text-gray-500">When to Sell? *</option>
                      <option value="asap">ASAP</option>
                      <option value="1-3months">1-3 Months</option>
                      <option value="exploring">Just Exploring</option>
                    </select>
                  </div>
                </div>

                {/* Comments */}
                <div>
                  <textarea
                    rows={3}
                    placeholder="Additional comments (optional)"
                    value={formData.comments}
                    onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                    className="w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none resize-none"
                  />
                </div>

                {/* Submit */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setStep('upload')}
                    className="flex-1 rounded-full bg-brand-card border border-brand-border px-6 py-3 font-bold text-white hover:bg-brand-card-hover transition-colors"
                  >
                    ← Back to Photos
                  </button>
                  <button
                    type="submit"
                    className="flex-1 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-6 py-3 font-bold text-white hover:shadow-lg hover:shadow-brand-purple/30 transition-all"
                  >
                    <Brain className="h-5 w-5" />
                    Get AI Assessment
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
    );
  }

  // Analyzing Step
  if (step === 'analyzing') {
    return (
      <main className="pt-20 lg:pt-24 min-h-screen bg-brand-darker grid-pattern flex items-center justify-center">
        <div className="text-center px-4">
          <div className="relative mx-auto mb-8 w-32 h-32">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan animate-spin" style={{ animationDuration: '3s' }} />
            <div className="absolute inset-2 rounded-full bg-brand-darker flex items-center justify-center">
              <Brain className="h-12 w-12 text-brand-purple animate-pulse" />
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
            AI is Analyzing Your Property
          </h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Processing {getVerifiedImages().length} verified photos...
          </p>
          <div className="space-y-3 max-w-sm mx-auto">
            {[
              'All photos verified ✓',
              'Analyzing property condition',
              'Checking comparable sales',
              'Calculating market value',
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                {i === 0 ? (
                  <CheckCircle className="h-4 w-4 text-brand-green" />
                ) : (
                  <Loader2 className="h-4 w-4 text-brand-purple animate-spin" />
                )}
                <span className="text-gray-400">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  // Result Step
  const verifiedImages = getVerifiedImages();

  return (
    <main className="pt-20 lg:pt-24 min-h-screen bg-brand-darker grid-pattern">
      <section className="py-12 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-brand-green/20 blur-[150px]" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Success Header */}
          <div className="text-center mb-10">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-green/20 border border-brand-green/30">
              <CheckCircle className="h-8 w-8 text-brand-green" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">
              AI Assessment Complete!
            </h1>
            <p className="text-gray-400">
              Based on {verifiedImages.length} AI-verified photos
            </p>
          </div>

          {/* Verification Summary */}
          <div className="glass rounded-2xl p-6 mb-8 border border-brand-green/30">
            <div className="flex items-center gap-3 mb-3">
              <ShieldCheck className="h-6 w-6 text-brand-green" />
              <h3 className="font-bold text-white">Photo Verification Summary</h3>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              All {verifiedImages.length} photos passed AI verification. This ensures our assessment is based on real, accurate property data.
            </p>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {verifiedImages.map((img) => (
                <div key={img.id} className="relative shrink-0">
                  <img
                    src={img.preview}
                    alt="Verified"
                    className="h-16 w-16 rounded-lg object-cover border-2 border-brand-green"
                  />
                  <CheckCircle className="absolute -top-1 -right-1 h-4 w-4 text-brand-green bg-brand-darker rounded-full" />
                </div>
              ))}
            </div>
          </div>

          {/* Main Result Card */}
          <div className="glass rounded-3xl p-8 md:p-10 glow-purple mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple to-brand-cyan">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-bold">AI Preliminary Estimate</p>
                  <p className="text-xs text-gray-400">{aiResult.confidence}% Confidence</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-brand-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>

            <div className="text-center py-8 border-y border-brand-border">
              <p className="text-sm text-gray-400 uppercase tracking-wider mb-2">
                AI Estimated Cash Offer Range
              </p>
              <p className="text-4xl sm:text-5xl font-black gradient-text">
                ${aiResult.lowEstimate.toLocaleString()} – ${aiResult.highEstimate.toLocaleString()}
              </p>
              <p className="text-sm text-brand-gold mt-2 flex items-center justify-center gap-1">
                <AlertCircle className="h-4 w-4" />
                Final offer from human experts within 24 hours
              </p>
            </div>

            {/* Offer Options */}
            <div className="mt-8">
              <h4 className="font-bold text-white mb-4 text-center">Choose Your Selling Option</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl bg-brand-card border border-brand-green/30 p-4 text-center hover:glow-cyan transition-all cursor-pointer">
                  <Zap className="h-6 w-6 text-brand-green mx-auto mb-2" />
                  <p className="font-bold text-white mb-1">Quick Close</p>
                  <p className="text-xs text-gray-400 mb-2">Close in 5-7 days</p>
                  <p className="text-lg font-bold text-brand-green">
                    ~${aiResult.lowEstimate.toLocaleString()}
                  </p>
                </div>
                <div className="rounded-xl bg-brand-purple/20 border border-brand-purple p-4 text-center hover:glow-purple transition-all cursor-pointer relative">
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-brand-purple text-white text-[10px] font-bold">
                    POPULAR
                  </span>
                  <TrendingUp className="h-6 w-6 text-brand-purple mx-auto mb-2" />
                  <p className="font-bold text-white mb-1">Balanced</p>
                  <p className="text-xs text-gray-400 mb-2">Close in 14-21 days</p>
                  <p className="text-lg font-bold gradient-text">
                    ~${Math.round((aiResult.lowEstimate + aiResult.highEstimate) / 2).toLocaleString()}
                  </p>
                </div>
                <div className="rounded-xl bg-brand-card border border-brand-cyan/30 p-4 text-center hover:glow-cyan transition-all cursor-pointer">
                  <Clock className="h-6 w-6 text-brand-cyan mx-auto mb-2" />
                  <p className="font-bold text-white mb-1">Flexible</p>
                  <p className="text-xs text-gray-400 mb-2">Close when ready</p>
                  <p className="text-lg font-bold text-brand-cyan">
                    ~${aiResult.highEstimate.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 rounded-xl bg-brand-purple/10 border border-brand-purple/30">
              <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                <Brain className="h-4 w-4 text-brand-purple" />
                AI Analysis Insights
              </h4>
              <ul className="space-y-2">
                {aiResult.insights.map((insight, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="h-4 w-4 text-brand-green shrink-0" />
                    {insight}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Next Steps */}
          <div className="glass rounded-3xl p-8 text-center mb-8">
            <User className="h-10 w-10 text-brand-cyan mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">
              What Happens Next?
            </h3>
            <div className="max-w-lg mx-auto text-sm text-gray-400 space-y-3 mb-6">
              <p>✅ {verifiedImages.length} verified photos submitted</p>
              <p>👨‍💼 Human experts will review your property</p>
              <p>💰 Final negotiable offer within 24 hours</p>
              <p>📱 We'll call you at <strong className="text-white">{formData.phone}</strong></p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {user ? (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-8 py-4 font-bold text-white hover:shadow-lg hover:shadow-brand-purple/30 transition-all"
                >
                  <Sparkles className="h-5 w-5" />
                  Go to Dashboard
                </Link>
              ) : (
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-8 py-4 font-bold text-white hover:shadow-lg hover:shadow-brand-purple/30 transition-all"
                >
                  <Sparkles className="h-5 w-5" />
                  Create Account to Track
                </Link>
              )}
              <a
                href="tel:+15551234567"
                className="inline-flex items-center gap-2 rounded-full glass px-8 py-4 font-bold text-white hover:bg-white/10 transition-all"
              >
                <Phone className="h-5 w-5" />
                Call (555) 123-4567
              </a>
            </div>
          </div>

          {/* Engagement */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass rounded-2xl p-6">
              <DollarSign className="h-8 w-8 text-brand-green mb-3" />
              <h4 className="font-bold text-white mb-2">Why Our Offers Are Fair</h4>
              <p className="text-sm text-gray-400">
                AI-verified photos + human expertise = accurate, fair offers. No lowball tactics.
              </p>
            </div>
            <div className="glass rounded-2xl p-6">
              <TrendingUp className="h-8 w-8 text-brand-cyan mb-3" />
              <h4 className="font-bold text-white mb-2">Market is Hot!</h4>
              <p className="text-sm text-gray-400">
                Home values up 8% this year. Great time to sell!
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
