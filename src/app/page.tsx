'use server';

import { Suspense } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Repeat } from 'lucide-react';
import { getSignals, getUserById } from '@/lib/placeholder-data';
import NewSignalForm from '@/components/feed/new-signal-form';

async function SignalFeed() {
  const signals = await getSignals();

  return (
    <div className="space-y-4">
      {signals.map(async (signal) => {
        const user = await getUserById(signal.userId);
        return (
          <Card key={signal.id}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Avatar className="h-10 w-10 border">
                  {user?.avatarUrl && <AvatarImage src={user?.avatarUrl} alt={user?.displayName} />}
                  <AvatarFallback>
                    {user?.displayName?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{user?.displayName}</h3>
                    <p className="text-xs text-muted-foreground">
                      @{user?.username} &middot;{' '}
                      {new Date(signal.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <p className="mt-2 text-foreground/90">{signal.content}</p>
                  <div className="mt-4 flex items-center gap-6 text-muted-foreground">
                    <button className="flex items-center gap-2 hover:text-primary transition-colors">
                      <Heart className="h-4 w-4" />
                      <span className="text-sm">{signal.applause}</span>
                    </button>
                    <button className="flex items-center gap-2 hover:text-primary transition-colors">
                      <Repeat className="h-4 w-4" />
                      <span className="text-sm">{signal.amplifies}</span>
                    </button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export default async function Home() {
  return (
    <div className="w-full max-w-3xl mx-auto py-8 px-4 md:px-0">
      <h1 className="font-headline text-4xl mb-6">Signal Feed</h1>
      <NewSignalForm />
      <div className="mt-8">
        <Suspense fallback={<p>Loading signals...</p>}>
          <SignalFeed />
        </Suspense>
      </div>
    </div>
  );
}
