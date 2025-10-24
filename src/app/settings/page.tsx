'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useUser, useFirestore, updateDocumentNonBlocking } from "@/firebase";
import { doc } from "firebase/firestore";
import { useDoc, useMemoFirebase } from "@/firebase";
import type { UserProfile } from "@/lib/types";

export default function SettingsPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const userRef = useMemoFirebase(() => user ? doc(firestore, 'users', user.uid) : null, [user, firestore]);
  const { data: userProfile, isLoading } = useDoc<UserProfile>(userRef);

  const handlePrivacyChange = (value: 'public' | 'followers-only' | 'private') => {
    if (userRef) {
      updateDocumentNonBlocking(userRef, { privacySetting: value });
    }
  };

  if (isLoading) {
    return <div>Loading settings...</div>
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-3xl">
      <header className="mb-8">
        <h1 className="font-headline text-5xl mb-2">Settings</h1>
        <p className="text-lg text-muted-foreground">
          Manage your account, privacy, and notification preferences.
        </p>
      </header>
      
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Profile Privacy</CardTitle>
            <CardDescription>Control who can see your profile and projects.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between space-x-2">
              <Label htmlFor="profile-visibility" className="flex flex-col space-y-1">
                <span>Profile Visibility</span>
                <span className="font-normal leading-snug text-muted-foreground">
                  Choose who can see your full profile, including your skill tree and kudos.
                </span>
              </Label>
              <Select value={userProfile?.privacySetting || 'public'} onValueChange={handlePrivacyChange}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select visibility" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="public">Public</SelectItem>
                  <SelectItem value="followers">Followers Only</SelectItem>
                  <SelectItem value="private">Private</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Notifications</CardTitle>
            <CardDescription>Manage how you receive notifications from EchoCore.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between space-x-2">
              <Label htmlFor="quiet-mode" className="flex flex-col space-y-1">
                <span>Quiet Mode</span>
                <span className="font-normal leading-snug text-muted-foreground">
                  Temporarily pause all notifications for a focused session.
                </span>
              </Label>
              <Switch id="quiet-mode" />
            </div>
            <Separator />
            <div className="flex items-center justify-between space-x-2">
              <Label htmlFor="email-notifications" className="flex flex-col space-y-1">
                <span>Email Notifications</span>
                <span className="font-normal leading-snug text-muted-foreground">
                  Receive summaries and important updates via email.
                </span>
              </Label>
              <Switch id="email-notifications" defaultChecked />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Data & Privacy</CardTitle>
            <CardDescription>Manage your personal data.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div>
              <Label>Export Your Data</Label>
              <p className="text-sm text-muted-foreground">Download a copy of your signals, projects, and profile information.</p>
            </div>
            <Button variant="outline">Export Data</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
