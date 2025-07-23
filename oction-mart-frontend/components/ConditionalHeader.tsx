"use client";
import React from 'react';
import { usePathname } from 'next/navigation';
import Header from './Header';

export default function ConditionalHeader() {
  const pathname = usePathname();
  if (pathname === '/buyer-launch') return null;
  return <Header />;
} 