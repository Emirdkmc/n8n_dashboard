import { Conversation, Message, Lead } from './types';

export const mockDashboardData = {
    inbound: 142,
    outbound: 85,
    newLeads: 12,
    agentQueue: 5,
};

export const mockRecentConversations: Partial<Conversation & { lead_name: string, lead_status: string, phone_e164: string }>[] = [
    {
        id: 'mc-1',
        lead_id: 'ml-1',
        lead_name: 'Ahmet Yılmaz',
        lead_status: 'new',
        phone_e164: '+905325551122',
        last_message_at: new Date(Date.now() - 1000 * 60 * 30), // 30 min ago
    },
    {
        id: 'mc-2',
        lead_id: 'ml-2',
        lead_name: 'Ayşe Demir',
        lead_status: 'interested',
        phone_e164: '+905335553344',
        last_message_at: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    },
    {
        id: 'mc-3',
        lead_id: 'ml-3',
        lead_name: 'Mehmet Öz',
        lead_status: 'agent_queue',
        phone_e164: '+905355556677',
        last_message_at: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
    },
    {
        id: 'mc-4',
        lead_id: 'ml-4',
        lead_name: 'Zeynep Kaya',
        lead_status: 'closed',
        phone_e164: '+905425558899',
        last_message_at: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    },
];

export const mockLead: Lead = {
    id: 'l-1',
    phone_e164: '+905321002030',
    name: 'Ahmet Yılmaz',
    status: 'new',
    created_at: new Date()
};

export const mockMessages: any[] = [
    {
        id: 'msg-1',
        conversation_id: 'mc-2',
        direction: 'in',
        content: 'Merhaba, ilanla ilgileniyorum. Fiyat son ne olur?',
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 2.5),
    },
    {
        id: 'msg-2',
        conversation_id: 'mc-2',
        direction: 'out',
        content: 'Merhaba Ayşe Hanım, ilginiz için teşekkürler. İlan fiyatımız günceldir. Dilerseniz randevu oluşturabilirim.',
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 2.4),
    },
    {
        id: 'msg-3',
        conversation_id: 'mc-2',
        direction: 'in',
        content: 'Tamam, ne zaman görebilirim?',
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 2.3),
    }
];
