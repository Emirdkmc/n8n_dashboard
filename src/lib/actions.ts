'use server';

import { query } from './db';
import { Conversation, Message, Lead, AgentQueueItem } from './types';
import { mockDashboardData, mockRecentConversations, mockMessages, mockLead } from './mock';

const USE_MOCK = process.env.MOCK_DATA === 'true';

export async function getDashboardKPIs() {
  if (USE_MOCK) return mockDashboardData;

  // 1. Inbound Messages Today
  const inboundRes = await query(`
    SELECT count(*) as count 
    FROM messages 
    WHERE direction = 'in' 
      AND created_at >= current_date
  `);

  // 2. Outbound Messages Today
  const outboundRes = await query(`
    SELECT count(*) as count 
    FROM messages 
    WHERE direction = 'out' 
      AND created_at >= current_date
  `);

  // 3. New Leads Today
  const leadsRes = await query(`
    SELECT count(*) as count 
    FROM leads 
    WHERE created_at >= current_date
  `);

  // 4. Agent Queue Open
  const agentQueueRes = await query(`
    SELECT count(*) as count 
    FROM agent_queue 
    WHERE status = 'open'
  `);

  return {
    inbound: parseInt(inboundRes.rows[0].count, 10),
    outbound: parseInt(outboundRes.rows[0].count, 10),
    newLeads: parseInt(leadsRes.rows[0].count, 10),
    agentQueue: parseInt(agentQueueRes.rows[0].count, 10),
  };
}

export async function getRecentConversations(limit = 20, offset = 0) {
  if (USE_MOCK) return mockRecentConversations.slice(offset, offset + limit);

  const text = `
    SELECT 
      c.id, 
      c.lead_id, 
      l.phone_e164, 
      l.name as lead_name,
      l.status as lead_status,
      MAX(m.created_at) as last_message_at
    FROM conversations c
    JOIN leads l ON c.lead_id = l.id
    LEFT JOIN messages m ON c.id = m.conversation_id
    GROUP BY c.id, l.id
    ORDER BY last_message_at DESC NULLS LAST
    LIMIT $1 OFFSET $2
  `;

  const res = await query(text, [limit, offset]);
  return res.rows as Partial<Conversation & { lead_name: string, lead_status: string, phone_e164: string }>[];
}

export async function getConversationHistory(conversationId: string) {
  if (USE_MOCK) return mockMessages;

  const text = `
    SELECT * 
    FROM messages 
    WHERE conversation_id = $1 
    ORDER BY created_at ASC
  `;
  const res = await query(text, [conversationId]);
  return res.rows as Message[];
}

export async function getLeadDetails(leadId: string) {
  if (USE_MOCK) return mockLead;

  const text = 'SELECT * FROM leads WHERE id = $1';
  const res = await query(text, [leadId]);
  return res.rows[0] as Lead;
}
