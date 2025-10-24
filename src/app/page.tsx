'use client';

import { Suspense } from 'react';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import type { Signal, UserProfile } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Repeat } from 'lucide-react';
import NewSignalForm from '@/components/feed/new-signal-form';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc } from 'firebase/firestore';

function SignalCard({ signal }: { signal: Signal }) {
  const firestore = useFirestore();

  const userRef = useMemoFirebase(
    () => (signal.authorId ? doc(firestore, 'users', signal.authorId) : null),
    [firestore, signal.authorId]
  );
  const { data: user } = useDoc<UserProfile>(userRef);

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-10 w-10 border">
            {user?.avatarUrl && (
              <AvatarImage src={user?.avatarUrl} alt={user?.displayName} />
            )}
            <AvatarFallback>{user?.displayName?.charAt(0)}</AvatarFallback>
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
                <span className="text-sm">{signal.kudosCount || 0}</span>
              </button>
              <button className="flex items-center gap-2 hover:text-primary transition-colors">
                <Repeat className="h-4 w-4" />
                <span className="text-sm">0</span>
              </button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


function SignalFeed() {
  const firestore = useFirestore();
  const signalsQuery = useMemoFirebase(
    () => query(collection(firestore, 'signal_posts'), orderBy('timestamp', 'desc'), limit(20)),
    [firestore]
  );
  
  const { data: signals, isLoading } = useCollection<Signal>(signalsQuery);

  if (isLoading) {
    return <p>Loading signals...</p>;
  }

  return (
    <div className="space-y-4">
      {signals?.map((signal) => (
        <SignalCard key={signal.id} signal={signal} />
      ))}
    </div>
  );
}

export default function Home() {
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
