import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: 'client' | 'admin';
  createdAt: string;
}

export interface PropertySubmission {
  id: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  beds: string;
  baths: string;
  sqft: string;
  condition: string;
  timeline: string;
  comments: string;
  photos: string[];
  aiEstimate: {
    low: number;
    high: number;
    confidence: number;
  };
  humanOffer: number | null;
  status: 'pending' | 'ai_reviewed' | 'human_reviewed' | 'offer_sent' | 'negotiating' | 'accepted' | 'rejected' | 'closed';
  notes: string[];
  createdAt: string;
  updatedAt: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string, phone: string) => Promise<boolean>;
  logout: () => void;
  submissions: PropertySubmission[];
  addSubmission: (submission: Omit<PropertySubmission, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateSubmission: (id: string, updates: Partial<PropertySubmission>) => void;
  getClientSubmissions: (clientId: string) => PropertySubmission[];
  getAllSubmissions: () => PropertySubmission[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo admin account
const ADMIN_ACCOUNT = {
  id: 'admin-001',
  email: 'admin@smarthome.ai',
  password: 'admin123',
  name: 'Admin User',
  phone: '(555) 000-0000',
  role: 'admin' as const,
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [submissions, setSubmissions] = useState<PropertySubmission[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('smarthome_user');
    const savedSubmissions = localStorage.getItem('smarthome_submissions');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedSubmissions) {
      setSubmissions(JSON.parse(savedSubmissions));
    }
    setIsLoading(false);
  }, []);

  // Save submissions to localStorage
  useEffect(() => {
    if (submissions.length > 0) {
      localStorage.setItem('smarthome_submissions', JSON.stringify(submissions));
    }
  }, [submissions]);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Check admin
    if (email === ADMIN_ACCOUNT.email && password === ADMIN_ACCOUNT.password) {
      const adminUser: User = {
        id: ADMIN_ACCOUNT.id,
        email: ADMIN_ACCOUNT.email,
        name: ADMIN_ACCOUNT.name,
        phone: ADMIN_ACCOUNT.phone,
        role: 'admin',
        createdAt: new Date().toISOString(),
      };
      setUser(adminUser);
      localStorage.setItem('smarthome_user', JSON.stringify(adminUser));
      return true;
    }

    // Check registered users
    const users = JSON.parse(localStorage.getItem('smarthome_users') || '[]');
    const foundUser = users.find((u: any) => u.email === email && u.password === password);
    
    if (foundUser) {
      const clientUser: User = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        phone: foundUser.phone,
        role: 'client',
        createdAt: foundUser.createdAt,
      };
      setUser(clientUser);
      localStorage.setItem('smarthome_user', JSON.stringify(clientUser));
      return true;
    }

    return false;
  };

  const signup = async (email: string, password: string, name: string, phone: string): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem('smarthome_users') || '[]');
    
    // Check if email exists
    if (users.some((u: any) => u.email === email)) {
      return false;
    }

    const newUser = {
      id: `client-${Date.now()}`,
      email,
      password,
      name,
      phone,
      role: 'client',
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem('smarthome_users', JSON.stringify(users));

    // Auto login
    const clientUser: User = {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      phone: newUser.phone,
      role: 'client',
      createdAt: newUser.createdAt,
    };
    setUser(clientUser);
    localStorage.setItem('smarthome_user', JSON.stringify(clientUser));

    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('smarthome_user');
  };

  const addSubmission = (submission: Omit<PropertySubmission, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newSubmission: PropertySubmission = {
      ...submission,
      id: `sub-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setSubmissions((prev) => [...prev, newSubmission]);
  };

  const updateSubmission = (id: string, updates: Partial<PropertySubmission>) => {
    setSubmissions((prev) =>
      prev.map((sub) =>
        sub.id === id
          ? { ...sub, ...updates, updatedAt: new Date().toISOString() }
          : sub
      )
    );
  };

  const getClientSubmissions = (clientId: string) => {
    return submissions.filter((sub) => sub.clientId === clientId);
  };

  const getAllSubmissions = () => {
    return submissions;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        logout,
        submissions,
        addSubmission,
        updateSubmission,
        getClientSubmissions,
        getAllSubmissions,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
