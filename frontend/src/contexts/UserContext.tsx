import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'user' | 'admin';
  avatar?: string;
  addresses: Address[];
  createdAt: Date;
}

export interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: Address;
  date: Date;
  estimatedDelivery?: Date;
  trackingNumber?: string;
}

interface UserContextType {
  currentUser: UserProfile | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (addressId: string, updates: Partial<Address>) => void;
  deleteAddress: (addressId: string) => void;
  placeOrder: (orderData: Omit<Order, 'id' | 'date' | 'status'>) => string;
  getOrderById: (orderId: string) => Order | null;
  getOrderHistory: (userId: string) => Order[];
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

// Mock database - in production, this would be replaced with actual API calls
const mockUsers: UserProfile[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    type: 'user',
    addresses: [],
    createdAt: new Date('2023-01-15')
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+1 (555) 987-6543',
    type: 'admin',
    addresses: [],
    createdAt: new Date('2023-02-20')
  },
  {
    id: '3',
    name: 'Admin User',
    email: 'admin@analytics.com',
    phone: '+1 (555) 111-2222',
    type: 'admin',
    addresses: [],
    createdAt: new Date('2023-01-01')
  }
];

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [users, setUsers] = useState<UserProfile[]>(mockUsers);
  const [orders, setOrders] = useState<Order[]>([]);

  // Load user data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  const updateUserProfile = (updates: Partial<UserProfile>) => {
    if (!currentUser) return;
    
    const updatedUser = { ...currentUser, ...updates };
    setCurrentUser(updatedUser);
    
    // Update in users array
    setUsers(prev => prev.map(user => 
      user.id === currentUser.id ? updatedUser : user
    ));
  };

  const addAddress = (address: Omit<Address, 'id'>) => {
    if (!currentUser) return;
    
    const newAddress: Address = {
      ...address,
      id: `addr-${Date.now()}`
    };
    
    const updatedAddresses = [...currentUser.addresses, newAddress];
    updateUserProfile({ addresses: updatedAddresses });
  };

  const updateAddress = (addressId: string, updates: Partial<Address>) => {
    if (!currentUser) return;
    
    const updatedAddresses = currentUser.addresses.map(addr =>
      addr.id === addressId ? { ...addr, ...updates } : addr
    );
    
    updateUserProfile({ addresses: updatedAddresses });
  };

  const deleteAddress = (addressId: string) => {
    if (!currentUser) return;
    
    const updatedAddresses = currentUser.addresses.filter(addr => addr.id !== addressId);
    updateUserProfile({ addresses: updatedAddresses });
  };

  const placeOrder = (orderData: Omit<Order, 'id' | 'date' | 'status'>): string => {
    const orderId = `order-${Date.now()}`;
    const newOrder: Order = {
      ...orderData,
      id: orderId,
      date: new Date(),
      status: 'pending',
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
    };
    
    setOrders(prev => [...prev, newOrder]);
    return orderId;
  };

  const getOrderById = (orderId: string): Order | null => {
    return orders.find(order => order.id === orderId) || null;
  };

  const getOrderHistory = (userId: string): Order[] => {
    return orders.filter(order => order.userId === userId);
  };

  const login = (email: string, password: string): boolean => {
    const user = findUserByCredentials(email, password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  // Helper function to find user by credentials
  const findUserByCredentials = (email: string, password: string): UserProfile | null => {
    // In a real app, password would be hashed and verified properly
    const credentialsMap: { [key: string]: string } = {
      'admin@datamart.com': 'admin123',
      'user@datamart.com': 'user123',
      'customer@gmail.com': 'customer123'
    };
    
    if (credentialsMap[email] === password) {
      return users.find(user => user.email === email) || null;
    }
    
    return null;
  };

  const value: UserContextType = {
    currentUser,
    login,
    logout,
    updateProfile: updateUserProfile,
    addAddress,
    updateAddress,
    deleteAddress,
    placeOrder,
    getOrderById,
    getOrderHistory
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};
