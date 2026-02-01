export type MessageDirection = 'in' | 'out';

export interface Lead {
  id: string; // UUID
  phone_e164: string;
  name?: string;
  source?: string;
  status: string; // 'new', 'dnc', etc.
  ilan_id?: number;
  created_at?: Date;
  updated_at?: Date;
}

export interface Conversation {
  id: string; // UUID
  lead_id: string; // UUID
  wa_phone_number_id?: string;
  created_at?: Date;
  updated_at?: Date;
  // Joins
  lead?: Lead;
  last_message_at?: Date; // Computed
  unread_count?: number; // Computed
}

export interface Message {
  id: string; // UUID
  conversation_id: string; // UUID
  direction: MessageDirection;
  wa_message_id?: string;
  content?: string;
  template_name?: string;
  phone_e164?: string;
  created_at: Date;
  raw_json?: any;
}

export interface Classification {
  id: string;
  conversation_id: string;
  message_id: string;
  intent: string;
  sentiment: string;
  urgency: string;
  call_ok?: boolean;
  notes?: string;
  created_at: Date;
}

export interface AgentQueueItem {
  id: string;
  conversation_id: string;
  lead_id: string;
  status: 'open' | 'resolved' | 'archived';
  notes?: string;
  created_at: Date;
}
