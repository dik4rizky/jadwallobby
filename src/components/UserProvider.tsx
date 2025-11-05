"use client";

import { createContext, useContext, ReactNode } from 'react';
import { User } from '@src/types/user'; // Impor tipe

// 1. Buat Context
const UserContext = createContext<User | null>(null);

// 2. Hook untuk Konsumsi Data
export const useUser = () => {
  const context = useContext(UserContext);
  // Tambahkan pengecekan jika Anda ingin memastikan user tidak null
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};

// 3. Provider Component (Client Component)
export default function UserProvider({ children, userData }: { children: ReactNode, userData: User }) {
  return (
    <UserContext.Provider value={userData}>
      {children}
    </UserContext.Provider>
  );
}