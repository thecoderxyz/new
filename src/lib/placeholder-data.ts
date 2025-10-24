import { PlaceHolderImages } from './placeholder-images';
import { UserProfile as User, SignalPost as Signal, ProjectHub as Project } from './types';


const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';


const users: User[] = [
  {
    id: '1',
    username: 'avamartinez',
    displayName: 'Ava Martinez',
    avatarUrl: getImage('user1'),
    bio: 'Digital artist & creative coder. Exploring the intersection of art and technology.',
    skillTreeId: 'st1',
    projectHubIds: ['p1'],
  },
  {
    id: '2',
    username: 'liamchen',
    displayName: 'Liam Chen',
    avatarUrl: getImage('user2'),
    bio: 'Sustainable fashion designer. Weaving stories into fabric.',
    skillTreeId: 'st2',
    projectHubIds: ['p2'],
  },
  {
    id: '3',
    username: 'chloemoreau',
    displayName: 'Chloé Moreau',
    avatarUrl: getImage('user3'),
    bio: 'Indie game developer & pixel art enthusiast. Making worlds one sprite at a time.',
    skillTreeId: 'st3',
    projectHubIds: ['p3'],
  },
  {
    id: '4',
    username: 'samk',
    displayName: 'Sam K.',
    avatarUrl: getImage('user4'),
    bio: 'UI/UX Designer & front-end developer. Passionate about creating beautiful and intuitive user experiences.',
    skillTreeId: 'st4',
    projectHubIds: [],
  },
];

const signals: Signal[] = [
  {
    id: 's1',
    authorId: '1',
    content: 'Just minted a new piece from my "Flow Fields" collection! It explores the chaotic yet beautiful patterns of nature. Check it out on my project hub!',
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    kudosCount: 128,
    topicIds: [],
  },
  {
    id: 's2',
    authorId: '2',
    content: 'Experimenting with natural dyes made from avocado pits. The colors are so unexpectedly rich. Sustainability can be so beautiful.',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    kudosCount: 95,
    topicIds: [],
  },
  {
    id: 's3',
    authorId: '3',
    content: 'Just hit a major milestone on my game "Star Wanderer"! The dialogue system is finally complete. Pushing an update to the project hub with a new demo.',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    kudosCount: 256,
    topicIds: [],
  },
  {
    id: 's4',
    authorId: '1',
    content: 'Struggling with a shader bug in GLSL. If anyone has experience with raymarching, I could use some help! Posted a request in my project hub.',
    timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    kudosCount: 42,
    topicIds: [],
  },
];

const projects: Project[] = [
  {
    id: 'p1',
    creatorId: '1',
    name: 'Generative Art Explorer',
    description: 'A collection of interactive art pieces created with p5.js and GLSL shaders. This project is my journey into the world of generative art. I explore various algorithms and techniques to create dynamic, ever-changing visuals. The gallery includes pieces based on Perlin noise, reaction-diffusion systems, and fractal geometry.',
    milestoneIds: ['m1', 'm2', 'm3', 'm4'],
    privacySetting: 'public'
  },
  {
    id: 'p2',
    creatorId: '2',
    name: 'Sustainable Fashion Line',
    description: 'Creating a capsule collection using only upcycled and organic materials. This is my attempt to build a fashion line that is both beautiful and kind to our planet. Every piece is thoughtfully designed and crafted from materials that would otherwise go to waste. The process focuses on zero-waste pattern cutting and natural dyeing techniques.',
    milestoneIds: ['m5', 'm6', 'm7', 'm8'],
    privacySetting: 'public'
  },
  {
    id: 'p3',
    creatorId: '3',
    name: 'Indie Game Devlog: Star Wanderer',
    description: 'A cozy sci-fi RPG about exploration and friendship. Follow my development journey! Star Wanderer is a passion project of mine. It combines classic RPG elements with a focus on narrative and character development. This hub is where I post all my updates, from pixel art and character design to programming challenges and story writing.',
    milestoneIds: ['m9', 'm10', 'm11', 'm12'],
    privacySetting: 'public'
  },
];

export async function getSignals(): Promise<Signal[]> {
  return Promise.resolve(signals);
}

export async function getUsers(): Promise<User[]> {
  return Promise.resolve(users);
}

export async function getUserById(id: string): Promise<User | undefined> {
  return Promise.resolve(users.find(u => u.id === id));
}

export async function getUserByUsername(username: string): Promise<User | undefined> {
    return Promise.resolve(users.find(u => u.username === username));
}

export async function getProjects(): Promise<Project[]> {
  return Promise.resolve(projects);
}

export async function getProjectById(id: string): Promise<Project | undefined> {
  return Promise.resolve(projects.find(p => p.id === id));
}

export async function getProjectsByUserId(userId: string): Promise<Project[]> {
    return Promise.resolve(projects.filter(p => p.creatorId === userId));
}

export async function getSignalsByUserId(userId: string): Promise<Signal[]> {
    return Promise.resolve(signals.filter(s => s.authorId === userId));
}
