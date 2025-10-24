import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, MessageSquare, Trophy } from 'lucide-react';
import Link from 'next/link';

const workshops = [
  {
    title: '30-Day Character Design Challenge',
    description: 'Sharpen your skills by creating a new character every day for a month. Prompts provided!',
    type: 'Live Challenge',
    icon: Trophy,
  },
  {
    title: 'Mastering Color Theory Library',
    description: 'A comprehensive collection of resources, tutorials, and examples on color theory.',
    type: 'Resource Library',
    icon: BookOpen,
  },
  {
    title: 'Web Animation Q&A Forum',
    description: 'Ask experts about GSAP, Framer Motion, and CSS animations. Get answers and feedback.',
    type: 'Q&A Forum',
    icon: MessageSquare,
  },
  {
    title: 'Generative AI for Artists',
    description: 'Explore tools and techniques for integrating AI into your creative workflow.',
    type: 'Resource Library',
    icon: BookOpen,
  },
   {
    title: 'Pixel Art Weekly Sprint',
    description: 'Join our weekly challenge to create a small pixel art piece based on a theme.',
    type: 'Live Challenge',
    icon: Trophy,
  },
   {
    title: 'Game Dev Help Desk',
    description: 'Stuck on a problem in Unity or Godot? Post your questions here for community support.',
    type: 'Q&A Forum',
    icon: MessageSquare,
  },
];

export default function WorkshopsPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <header className="mb-8">
        <h1 className="font-headline text-5xl mb-2">Workshop Discovery</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Community-curated spaces to learn, grow, and connect with fellow creators.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {workshops.map((workshop, index) => {
          const Icon = workshop.icon;
          return (
            <Card key={index} className="flex flex-col">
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
        })}
      </div>
    </div>
  );
}
