export type UserProfile = {
    id: string;
    username: string;
    displayName: string;
    avatarUrl: string;
    bio: string;
    skillTreeId: string;
    projectHubIds: string[];
    privacySetting?: 'public' | 'followers-only' | 'private';
};
  
export type SignalPost = {
    id: string;
    authorId: string;
    content: string;
    timestamp: string;
    topicIds: string[];
    kudosCount?: number;
};
  
export type ProjectHub = {
    id: string;
    creatorId: string;
    name: string;
    description: string;
    milestoneIds: string[];
    privacySetting: 'public' | 'private' | 'followers-only';
};

export type Milestone = {
    id: string;
    projectHubId: string;
    title: string;
    description: string;
    dueDate: string;
    status: 'in-progress' | 'completed' | 'blocked';
};

export type Workshop = {
    id: string;
    title: string;
    description: string;
    type: 'Live Challenge' | 'Resource Library' | 'Q&A Forum';
    icon: string;
}
