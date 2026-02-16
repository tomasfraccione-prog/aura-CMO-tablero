
export enum FunnelStage {
  LEAD = 'Lead',
  MQL = 'MQL',
  SQL = 'SQL',
  MEETING_BOOKED = 'Meeting Booked',
  PROPOSAL = 'Proposal Sent',
  CLOSED_WON = 'Closed Won',
  CLOSED_LOST = 'Closed Lost'
}

export enum AcquisitionChannel {
  INBOUND_TEST = 'Inbound Lead Magnet (Test)',
  OUTBOUND_LI = 'Outbound LinkedIn',
  GENERAL_ADS = 'General Ads (Direct)',
}

export interface LeadEntry {
  id: string;
  date: string;
  name: string;
  company: string;
  vertical: 'Logistics' | 'Games' | 'Distribution' | 'Other';
  channel: AcquisitionChannel;
  assistedBy?: AcquisitionChannel[];
  funnelStage: FunnelStage;
  leadScore: number;
  estLTV: number;
  cac: number;
}

export interface KPIStats {
  label: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down' | 'neutral';
}
