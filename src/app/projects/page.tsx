'use client';

import { Suspense } from 'react';
import { useCollection, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import type { ProjectHub, UserProfile } from '@/lib/types';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

function ProjectCard({ project }: { project: ProjectHub & { id: string } }) {
    const firestore = useFirestore();
    const userRef = useMemoFirebase(() => project.creatorId ? doc(firestore, 'users', project.creatorId) : null, [firestore, project.creatorId]);
    const { data: user, isLoading } = useDoc<UserProfile>(userRef);

    if (isLoading) {
        return (
             <Card className="flex flex-col animate-pulse">
                <CardHeader>
                    <div className="aspect-video relative overflow-hidden rounded-md mb-4 bg-secondary">
                    </div>
                    <div className="h-6 bg-secondary rounded w-3/4" />
                    <div className="h-4 bg-secondary rounded w-1/2" />
                </CardHeader>
                <CardContent className="flex-grow">
                    <div className="h-4 bg-secondary rounded w-full mb-2" />
                    <div className="h-4 bg-secondary rounded w-5/6" />
                </CardContent>
                <CardFooter>
                   <div className="h-10 bg-secondary rounded w-full" />
                </CardFooter>
            </Card>
        );
    }
    
    return (
         <Card key={project.id} className="flex flex-col">
            <CardHeader>
                <div className="aspect-video relative overflow-hidden rounded-md mb-4">
                    <Image
                        src={`https://picsum.photos/seed/${project.id}/600/400`}
                        alt={project.name}
                        fill
                        className="object-cover"
                        data-ai-hint="abstract art"
                    />
                </div>
                <CardTitle className="font-headline text-2xl">{project.name}</CardTitle>
                <CardDescription>By {user?.displayName || '...'}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                <p className="text-muted-foreground text-sm">{project.description}</p>
            </CardContent>
            <CardFooter>
                <Button asChild className="w-full">
                    <Link href={`/projects/${project.id}`}>View Project <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
            </CardFooter>
        </Card>
    )
}


function ProjectGrid() {
    const firestore = useFirestore();
    const projectsQuery = useMemoFirebase(() => collection(firestore, 'project_hubs'), [firestore]);
    const { data: projects, isLoading } = useCollection<ProjectHub>(projectsQuery);

    if (isLoading) {
        return <p>Loading projects...</p>
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects?.map((project) => (
               <ProjectCard key={project.id} project={project} />
            ))}
        </div>
    )
}


export default function ProjectsPage() {
    return (
        <div className="container mx-auto py-8 px-4">
            <header className="mb-8">
                <h1 className="font-headline text-5xl mb-2">Project Hubs</h1>
                <p className="text-lg text-muted-foreground max-w-2xl">
                    Dedicated spaces to showcase your work, track progress, and collaborate with others.
                </p>
            </header>
            <Suspense fallback={<p>Loading projects...</p>}>
                <ProjectGrid />
            </Suspense>
        </div>
    );
}
