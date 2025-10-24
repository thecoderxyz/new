'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { Workshop } from '@/lib/types';
import { collection } from 'firebase/firestore';
import { BookOpen, MessageSquare, Trophy, LucideIcon } from 'lucide-react';
import Link from 'next/link';

const iconMap: { [key: string]: LucideIcon } = {
  'Live Challenge': Trophy,
  'Resource Library': BookOpen,
  'Q&A Forum': MessageSquare,
};


function WorkshopCard({ workshop }: { workshop: Workshop }) {
  const Icon = iconMap[workshop.type] || BookOpen;
  return (
      <Card key={workshop.id} className="flex flex-col">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="bg-secondary p-3 rounded-lg">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="font-headline text-2xl">{workshop.title}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <CardDescription>{workshop.description}</CardDescription>
        </CardContent>
        <CardFooter className="flex justify-between items-center">
           <p className="text-sm font-medium text-primary">{workshop.type}</p>
           <Button asChild variant="outline">
              <Link href="#">Enter</Link>
           </Button>
        </CardFooter>
      </Card>
    );
}

export default function WorkshopsPage() {
  const firestore = useFirestore();
  const workshopsQuery = useMemoFirebase(() => collection(firestore, 'workshops'), [firestore]);
  const { data: workshops, isLoading } = useCollection<Workshop>(workshopsQuery);

  return (
    <div className="container mx-auto py-8 px-4">
      <header className="mb-8">
        <h1 className="font-headline text-5xl mb-2">Workshop Discovery</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Community-curated spaces to learn, grow, and connect with fellow creators.
        </p>
      </header>
      
      {isLoading && <p>Loading workshops...</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {workshops?.map((workshop) => (
          <WorkshopCard key={workshop.id} workshop={workshop} />
        ))}
      </div>
    </div>
  );
}
