export interface Pest {
    id: number;
    name: string;
    description: string;
    imageUrl: string;
}

export interface QuoteRequest {
    name: string;
    email: string;
    phone: string;
    pestType: string;
    address: string;
    details?: string;
}

export interface Lead {
    id: number;
    name: string;
    email: string;
    phone: string;
    createdAt: Date;
}