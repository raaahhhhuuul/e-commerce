import React, { createContext, useContext, useState, useEffect } from 'react';

interface Notification {
  id: string;
  message: string;
  timestamp: Date;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (message: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = (message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    const newNotification: Notification = {
      id: Date.now().toString(),
      message,
      timestamp: new Date(),
      type,
      read: false
    };
    
    setNotifications(prev => [newNotification, ...prev]);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  // Simulate real-time changes
  useEffect(() => {
    const simulateRealTimeChanges = () => {
      const changes = [
        { message: 'New sales data processed - Revenue updated', type: 'success' as const },
        { message: 'Hadoop job completed - Customer analytics ready', type: 'info' as const },
        { message: 'Low inventory alert - Product #1234', type: 'warning' as const },
        { message: 'New regional data available - Asia Pacific', type: 'info' as const },
        { message: 'Daily report generated successfully', type: 'success' as const },
        { message: 'System backup completed', type: 'info' as const },
        { message: 'Performance metrics updated', type: 'success' as const },
        { message: 'New user registered - Analytics dashboard', type: 'info' as const }
      ];

      const getRandomChange = () => {
        return changes[Math.floor(Math.random() * changes.length)];
      };

      const interval = setInterval(() => {
        const change = getRandomChange();
        addNotification(change.message, change.type);
      }, 15000); // Add notification every 15 seconds

      return () => clearInterval(interval);
    };

    const cleanup = simulateRealTimeChanges();
    return cleanup;
  }, []);

  const value: NotificationContextType = {
    notifications,
    unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
    clearNotifications
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
