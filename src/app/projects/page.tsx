import { Suspense } from 'react';
import { getProjects, getUserById } from '@/lib/placeholder-data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

async function ProjectGrid() {
    const projects = await getProjects();

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map(async (project) => {
                const user = await getUserById(project.userId);
                return (
                    <Card key={project.id} className="flex flex-col">
                        <CardHeader>
                            <div className="aspect-video relative overflow-hidden rounded-md mb-4">
                                <Image
                                    src={project.thumbnailUrl}
                                    alt={project.title}
                                    fill
                                    className="object-cover"
                                    data-ai-hint="abstract art"
                                />
                            </div>
                            <CardTitle className="font-headline text-2xl">{project.title}</CardTitle>
                            <CardDescription>By {user?.displayName}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-muted-foreground text-sm">{project.summary}</p>
                        </CardContent>
                        <CardFooter>
                            <Button asChild className="w-full">
                                <Link href={`/projects/${project.id}`}>View Project <ArrowRight className="ml-2 h-4 w-4" /></Link>
                            </Button>
                        </CardFooter>
                    </Card>
                );
            })}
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
