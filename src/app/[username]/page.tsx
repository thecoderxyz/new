'use client';
import { notFound } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Award, GitFork, Heart, Repeat, Rss, UserPlus } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import SkillTree from '@/components/profile/skill-tree';
import { useCollection, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, collection, query, where } from 'firebase/firestore';
import type { UserProfile, ProjectHub, SignalPost } from '@/lib/types';


export default function ProfilePage({ params }: { params: { username: string } }) {
  const firestore = useFirestore();

  // We are using the user ID as the username for simplicity in this example.
  const userRef = useMemoFirebase(() => doc(firestore, 'users', params.username), [firestore, params.username]);
  const { data: user, isLoading: isUserLoading } = useDoc<UserProfile>(userRef);

  const projectsQuery = useMemoFirebase(() => query(collection(firestore, 'project_hubs'), where('creatorId', '==', params.username)), [firestore, params.username]);
  const { data: projects, isLoading: areProjectsLoading } = useCollection<ProjectHub>(projectsQuery);

  const signalsQuery = useMemoFirebase(() => query(collection(firestore, 'signal_posts'), where('authorId', '==', params.username)), [firestore, params.username]);
  const { data: signals, isLoading: areSignalsLoading } = useCollection<SignalPost>(signalsQuery);


  if (isUserLoading) {
    return <div>Loading profile...</div>;
  }

  if (!user) {
    notFound();
  }
  

  return (
    <div className="container mx-auto py-8 px-4">
      {/* Profile Header */}
      <Card className="mb-8 overflow-hidden">
        <div className="h-32 bg-secondary" />
        <CardContent className="p-6">
          <div className="flex items-end gap-6 -mt-16">
            <Avatar className="h-32 w-32 border-4 border-card">
              <AvatarImage src={user.avatarUrl} alt={user.displayName} />
              <AvatarFallback className="text-4xl">{user.displayName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-grow pb-2">
              <h1 className="font-headline text-4xl">{user.displayName}</h1>
              <p className="text-muted-foreground">@{user.username}</p>
            </div>
            <div className="flex gap-2 pb-2">
              <Button variant="outline"><UserPlus /> Follow</Button>
              <Button className="bg-accent hover:bg-accent/90"><Award /> Give Kudos</Button>
            </div>
          </div>
          <p className="mt-4 text-foreground/80 max-w-2xl">{user.bio}</p>
        </CardContent>
      </Card>

      {/* Profile Content */}
      <Tabs defaultValue="skills" className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-6">
          <TabsTrigger value="skills"><GitFork className="mr-2 h-4 w-4" />Skill Tree</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="signals"><Rss className="mr-2 h-4 w-4" />Signals</TabsTrigger>
          <TabsTrigger value="kudos"><Award className="mr-2 h-4 w-4" />Kudos</TabsTrigger>
        </TabsList>

        <TabsContent value="skills">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Skill Tree</CardTitle>
              <CardDescription>A visual representation of skills grown through projects and endorsements.</CardDescription>
            </CardHeader>
            <CardContent>
              <SkillTree />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="projects">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {areProjectsLoading && <p>Loading projects...</p>}
            {projects?.map(p => (
              <Card key={p.id} className="flex flex-col">
                <CardHeader>
                    <div className="aspect-video relative overflow-hidden rounded-md mb-4">
                        <Image src={`https://picsum.photos/seed/${p.id}/600/400`} alt={p.name} fill className="object-cover" />
                    </div>
                    <CardTitle className="font-headline text-xl">{p.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="text-muted-foreground text-sm line-clamp-2">{p.description}</p>
                </CardContent>
                <CardFooter>
                    <Button asChild variant="outline" className="w-full">
                        <Link href={`/projects/${p.id}`}>View</Link>
                    </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="signals">
          <div className="space-y-4 max-w-3xl mx-auto">
             {areSignalsLoading && <p>Loading signals...</p>}
            {signals?.map(signal => (
              <Card key={signal.id}>
                <CardContent className="p-6">
                    <p className="mt-2 text-foreground/90">{signal.content}</p>
                    <div className="mt-4 flex items-center gap-6 text-muted-foreground">
                        <span className="flex items-center gap-2 text-sm"><Heart className="h-4 w-4" /> {signal.kudosCount || 0}</span>
                        <span className="flex items-center gap-2 text-sm"><Repeat className="h-4 w-4" /> 0</span>
                        <span className="text-xs">{new Date(signal.timestamp).toLocaleDateString()}</span>
                    </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="kudos">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Kudos Received</CardTitle>
              <CardDescription>Support from the community for great work and helpfulness.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center gap-4 p-3 bg-secondary rounded-lg">
                    <Award className="h-6 w-6 text-accent" />
                    <p><span className="font-semibold">Liam Chen</span> sent you kudos for your help on the animation forum!</p>
                </div>
                 <div className="flex items-center gap-4 p-3 bg-secondary rounded-lg">
                    <Award className="h-6 w-6 text-accent" />
                    <p><span className="font-semibold">Chloé Moreau</span> sent you kudos for your new generative art piece!</p>
                </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
