export interface CartLine {
  variantId: string;
  quantity: number;
}

export interface CartData {
  lines: CartLine[];
  giftBox: boolean;
  giftNoteEnabled: boolean;
  giftNote: string;
}

export interface AddResult {
  status: 'ok' | 'stock' | 'missing';
  /** Quantité réellement ajoutée (0 si le stock est déjà atteint). */
  added: number;
}
