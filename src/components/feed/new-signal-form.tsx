'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { ShieldAlert } from 'lucide-react';
import { postSignalAction } from '@/app/actions';
import { useUser, useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';

const formSchema = z.object({
  content: z.string().min(1, 'Signal cannot be empty.').max(280, 'Signal must be 280 characters or less.'),
});

export default function NewSignalForm() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Not authenticated',
        description: 'You must be logged in to post a signal.',
      });
      return;
    }

    startTransition(async () => {
      const result = await postSignalAction(values);

      const signalData = {
        content: result.filteredText,
        authorId: user.uid,
        timestamp: new Date().toISOString(),
        topicIds: [],
        kudosCount: 0,
      };

      const signalsCol = collection(firestore, 'signal_posts');
      addDocumentNonBlocking(signalsCol, signalData);

      if (result.toxicityDetected) {
        toast({
          title: 'Content Moderated',
          description: (
            <div className="flex items-start gap-2">
              <ShieldAlert className="h-5 w-5 text-destructive" />
              <p>Your post was updated to remove potentially harmful language.</p>
            </div>
          ),
          variant: 'destructive',
        });
        form.reset();
      } else {
        toast({
          title: 'Signal Sent!',
          description: 'Your signal is now live in the feed.',
        });
        form.reset();
      }
    });
  };

  if (!user) {
    return null; // Don't show the form if user is not logged in
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <Avatar className="h-10 w-10 border">
             <AvatarImage src={user.photoURL || undefined} alt={user.displayName || 'User'} />
            <AvatarFallback>{user.displayName?.charAt(0) || '?'}</AvatarFallback>
          </Avatar>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex-1 space-y-4">
              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        placeholder="What's on your mind? Share an update or ask a question..."
                        className="resize-none border-0 shadow-none focus-visible:ring-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end">
                <Button type="submit" disabled={isPending}>
                  {isPending ? 'Sending...' : 'Send Signal'}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </CardContent>
    </Card>
  );
}
