import { getRecentConversations } from '@/lib/actions';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from 'lucide-react'; // Placeholder until badge component created, or just use span

export async function RecentActivity() {
    const conversations = await getRecentConversations(5).catch(() => []);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
                {conversations.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No recent conversations.</p>
                ) : (
                    <div className="space-y-4">
                        {conversations.map((c) => (
                            <div key={c.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                                <div>
                                    <p className="font-medium">{c.lead_name || c.phone_e164 || 'Unknown'}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {c.last_message_at ? new Date(c.last_message_at).toLocaleString() : 'No date'}
                                    </p>
                                </div>
                                <div>
                                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                                        {c.lead_status || 'new'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
