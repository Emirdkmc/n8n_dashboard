import Link from 'next/link';

export function Navbar() {
    return (
        <nav className="border-b bg-background">
            <div className="flex h-16 items-center px-4 container mx-auto">
                <div className="font-bold text-lg mr-8">n8n Dashboard</div>
                <div className="flex gap-4 text-sm font-medium">
                    <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground">Overview</Link>
                    <Link href="/conversations" className="transition-colors hover:text-foreground/80 text-foreground/60">Conversations</Link>
                </div>
            </div>
        </nav>
    );
}
