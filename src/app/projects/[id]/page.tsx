'use client';
import { getProjectById, getUserById } from '@/lib/placeholder-data';
import { notFound } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Award, CheckCircle, HelpCircle, UserPlus } from 'lucide-react';
import Image from 'next/image';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { ProjectHub, UserProfile } from '@/lib/types';


export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const firestore = useFirestore();

  const projectRef = useMemoFirebase(() => doc(firestore, 'project_hubs', params.id), [firestore, params.id]);
  const { data: project, isLoading: isProjectLoading } = useDoc<ProjectHub>(projectRef);
  
  const userRef = useMemoFirebase(() => project ? doc(firestore, 'users', project.creatorId) : null, [firestore, project]);
  const { data: user, isLoading: isUserLoading } = useDoc<UserProfile>(userRef);

  if (isProjectLoading || isUserLoading) {
    return <div>Loading project...</div>;
  }
  
  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Header */}
          <header>
            <h1 className="font-headline text-5xl mb-2">{project.name}</h1>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Avatar className="h-6 w-6">
                <AvatarImage src={user?.avatarUrl} alt={user?.displayName} />
                <AvatarFallback>{user?.displayName?.charAt(0)}</AvatarFallback>
              </Avatar>
              <span>By {user?.displayName}</span>
            </div>
          </header>

          {/* Inspiration Gallery */}
          {project.milestoneIds?.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Inspiration Gallery</CardTitle>
              </CardHeader>
              <CardContent>
                <Carousel className="w-full">
                  <CarouselContent>
                    {['gallery1', 'gallery2', 'gallery3'].map((id, index) => (
                      <CarouselItem key={index}>
                        <div className="aspect-video relative">
                          <Image src={`https://picsum.photos/seed/${id}/800/450`} alt={`Gallery image ${index + 1}`} fill className="object-cover rounded-lg" data-ai-hint="digital patterns" />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="left-4" />
                  <CarouselNext className="right-4" />
                </Carousel>
              </CardContent>
            </Card>
          )}

          {/* Description */}
          <Card>
             <CardHeader>
                <CardTitle className="font-headline text-2xl">About this Project</CardTitle>
              </CardHeader>
            <CardContent>
              <p className="text-foreground/90 whitespace-pre-wrap">{project.description}</p>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Actions */}
          <Card>
            <CardContent className="p-4 grid grid-cols-2 gap-2">
                <Button variant="outline"><HelpCircle /> Ask for Help</Button>
                <Button variant="outline"><UserPlus /> Find Collaborators</Button>
                <Button className="col-span-2 bg-accent hover:bg-accent/90"><Award /> Give Kudos</Button>
            </CardContent>
          </Card>

          {/* Milestones */}
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Milestones</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {['Initial concept', 'First prototype', 'User testing'].map((milestone, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className={`mt-1 h-5 w-5 shrink-0 ${index < 2 ? 'text-primary' : 'text-muted-foreground/50'}`} />
                    <span className={`flex-1 ${index < 2 ? 'text-foreground' : 'text-muted-foreground'}`}>{milestone}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
