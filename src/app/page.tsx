import { getDashboardKPIs } from '@/lib/actions';
import { KPIGrid } from '@/components/dashboard/KPIGrid';
import { RecentActivity } from '@/components/dashboard/RecentActivity';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const kpiData = await getDashboardKPIs().catch(() => ({
    inbound: 0,
    outbound: 0,
    newLeads: 0,
    agentQueue: 0,
  }));

  return (
    <div className="container mx-auto py-10 space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">Overview of today's AI agent activity.</p>
      </div>

      <KPIGrid data={kpiData} />

      <RecentActivity />
    </div>
  );
}
