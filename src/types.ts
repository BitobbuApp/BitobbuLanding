export interface KPI {
  label: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
}

export interface ProviderProfile {
  name: string;
  isVerified: boolean;
  rating: number;
  reviewsCount: number;
  badges: string[];
  sector: string;
  location: string;
  bio: string;
  initials: string;
  transactions?: number;
  antiquity?: string;
  responseTime?: string;
  type?: string;
}

export interface DetailedOffer {
  id: string;
  provider: string;
  providerInitials: string;
  rating: number;
  pricePerUnit: number;
  totalPrice: number;
  deliveryTime: string;
  paymentTerms: string;
  notes: string;
  logistics?: string;
  warranty?: string;
  isBestPrice?: boolean;
  isFastestDelivery?: boolean;
  providerProfile?: ProviderProfile;
}

export interface RequestItem {
  id: string;
  product: string;
  category: string;
  quantity: string;
  status: 'Activo' | 'Concretada' | 'Pausada';
  expiration: string;
  offersCount: number;
  bestPrice: string;
  description?: string;
  offers: DetailedOffer[];
}

export interface Quote {
  id: string;
  product: string;
  status: 'Activo' | 'Concretada' | 'Pausada';
  offersCount: number;
  date: string;
}

export interface Offer {
  id: string;
  provider: string;
  rating: number;
  product: string;
  price: number;
  currency: string;
}

export interface Provider {
  id: string;
  name: string;
  rating: number;
  category: string;
  image: string;
  isVerified?: boolean;
  transactions?: number;
  antiquity?: string;
  responseTime?: string;
  location?: string;
  type?: string;
  initials?: string;
}

export type NegotiationStage = 
  | 'CONTACTO_INICIAL' 
  | 'EN_NEGOCIACION' 
  | 'COTIZACION_FORMAL_SOLICITADA' 
  | 'CONFIRMACION_TRATO_DIRECTO' 
  | 'COTIZACION_FORMAL_RECIBIDA' 
  | 'TRATO_CERRADO_PREPARANDO' 
  | 'EN_RUTA' 
  | 'RECEPCION_CONFIRMADA';

export type NegotiationPath = 'A' | 'B' | null; // A: Formal, B: Direct

export interface ChatMessage {
  id: string;
  senderId: string;
  senderType: 'buyer' | 'provider' | 'system';
  text: string;
  timestamp: string;
  attachment?: {
    name: string;
    url: string;
    type: 'pdf' | 'image' | 'other';
  };
}

export interface ChatSession {
  id: string;
  providerId: string;
  providerName: string;
  providerInitials: string;
  providerRating: number;
  isVerified: boolean;
  rfqId: string;
  rfqTitle: string;
  rfqCategoryIcon: string;
  lastMessage: string;
  unreadCount: number;
  stage: NegotiationStage;
  path: NegotiationPath;
  messages: ChatMessage[];
  dealTerms?: {
    product: string;
    quantity: string;
    pricePerUnit: number;
    total: number;
    deliveryDate: string;
    paymentMethod: string;
    buyerConfirmed: boolean;
    providerConfirmed: boolean;
  };
}
