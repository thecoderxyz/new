import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

export type User = {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
};

export type Signal = {
  id: string;
  userId: string;
  content: string;
  timestamp: string;
  applause: number;
  amplifies: number;
};

export type Project = {
  id: string;
  userId: string;
  title: string;
  summary: string;
  description: string;
  thumbnailUrl: string;
  galleryUrls: string[];
  milestones: { text: string; completed: boolean }[];
};

const users: User[] = [
  {
    id: '1',
    username: 'avamartinez',
    displayName: 'Ava Martinez',
    avatarUrl: getImage('user1'),
    bio: 'Digital artist & creative coder. Exploring the intersection of art and technology.',
  },
  {
    id: '2',
    username: 'liamchen',
    displayName: 'Liam Chen',
    avatarUrl: getImage('user2'),
    bio: 'Sustainable fashion designer. Weaving stories into fabric.',
  },
  {
    id: '3',
    username: 'chloemoreau',
    displayName: 'Chloé Moreau',
    avatarUrl: getImage('user3'),
    bio: 'Indie game developer & pixel art enthusiast. Making worlds one sprite at a time.',
  },
  {
    id: '4',
    username: 'samk',
    displayName: 'Sam K.',
    avatarUrl: getImage('user4'),
    bio: 'UI/UX Designer & front-end developer. Passionate about creating beautiful and intuitive user experiences.',
  },
];

const signals: Signal[] = [
  {
    id: 's1',
    userId: '1',
    content: 'Just minted a new piece from my "Flow Fields" collection! It explores the chaotic yet beautiful patterns of nature. Check it out on my project hub!',
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    applause: 128,
    amplifies: 12,
  },
  {
    id: 's2',
    userId: '2',
    content: 'Experimenting with natural dyes made from avocado pits. The colors are so unexpectedly rich. Sustainability can be so beautiful.',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    applause: 95,
    amplifies: 8,
  },
  {
    id: 's3',
    userId: '3',
    content: 'Just hit a major milestone on my game "Star Wanderer"! The dialogue system is finally complete. Pushing an update to the project hub with a new demo.',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    applause: 256,
    amplifies: 25,
  },
  {
    id: 's4',
    userId: '1',
    content: 'Struggling with a shader bug in GLSL. If anyone has experience with raymarching, I could use some help! Posted a request in my project hub.',
    timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    applause: 42,
    amplifies: 5,
  },
];

const projects: Project[] = [
  {
    id: 'p1',
    userId: '1',
    title: 'Generative Art Explorer',
    summary: 'A collection of interactive art pieces created with p5.js and GLSL shaders.',
    description: 'This project is my journey into the world of generative art. I explore various algorithms and techniques to create dynamic, ever-changing visuals. The gallery includes pieces based on Perlin noise, reaction-diffusion systems, and fractal geometry.',
    thumbnailUrl: getImage('project1-thumb'),
    galleryUrls: [getImage('gallery1'), getImage('gallery2'), getImage('gallery3')],
    milestones: [
      { text: 'Initial concept and setup', completed: true },
      { text: 'Develop Perlin noise flow field', completed: true },
      { text: 'Implement interactive controls', completed: true },
      { text: 'Explore reaction-diffusion algorithm', completed: false },
    ],
  },
  {
    id: 'p2',
    userId: '2',
    title: 'Sustainable Fashion Line',
    summary: 'Creating a capsule collection using only upcycled and organic materials.',
    description: 'This is my attempt to build a fashion line that is both beautiful and kind to our planet. Every piece is thoughtfully designed and crafted from materials that would otherwise go to waste. The process focuses on zero-waste pattern cutting and natural dyeing techniques.',
    thumbnailUrl: getImage('project2-thumb'),
    galleryUrls: [getImage('gallery4'), getImage('gallery5')],
    milestones: [
      { text: 'Source upcycled materials', completed: true },
      { text: 'Finalize capsule collection designs', completed: true },
      { text: 'Create patterns for first piece', completed: false },
      { text: 'Begin production', completed: false },
    ],
  },
  {
    id: 'p3',
    userId: '3',
    title: 'Indie Game Devlog: Star Wanderer',
    summary: 'A cozy sci-fi RPG about exploration and friendship. Follow my development journey!',
    description: 'Star Wanderer is a passion project of mine. It combines classic RPG elements with a focus on narrative and character development. This hub is where I post all my updates, from pixel art and character design to programming challenges and story writing.',
    thumbnailUrl: getImage('project3-thumb'),
    galleryUrls: [],
    milestones: [
      { text: 'Game design document', completed: true },
      { text: 'Player movement and basic physics', completed: true },
      { text: 'Dialogue system', completed: true },
      { text: 'First planet design', completed: false },
      { text: 'NPC interaction logic', completed: false },
    ],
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
    return Promise.resolve(projects.filter(p => p.userId === userId));
}

export async function getSignalsByUserId(userId: string): Promise<Signal[]> {
    return Promise.resolve(signals.filter(s => s.userId === userId));
}
