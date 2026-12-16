import { useEffect } from 'react';
import type { BoatCurrency, BoatStatus } from '../../shared/types.ts';

export function formatCad(amount: number): string {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPrice(amount: number, currency: BoatCurrency = 'CAD'): string {
  return new Intl.NumberFormat(currency === 'USD' ? 'en-US' : 'en-CA', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatHours(hours: number, customDisplay?: string, year?: number): string {
  if (customDisplay) return customDisplay;
  if (hours === 0) {
    return year && year < 2023 ? 'Upon Request' : 'New · 0 hrs';
  }
  return `${hours.toLocaleString('en-CA')} hrs`;
}

export function getStatusTextStyle(status: BoatStatus): string {
  switch (status) {
    case 'Available':
      return 'text-[#0F223A] font-medium';
    case 'Coming Soon':
      return 'text-[#1E40AF] font-medium';
    case 'Pending':
      return 'text-[#92400E] font-medium';
    case 'Sold':
      return 'text-[#64748B] font-medium';
  }
}

export function isRedMainImageTag(tag?: string): boolean {
  const normalized = (tag ?? '').trim().toLowerCase();
  return normalized === 'sale pending' || normalized === 'sold';
}

export function usePageMeta(title: string, description: string): void {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
  }, [title, description]);
}
