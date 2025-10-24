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

const formSchema = z.object({
  content: z.string().min(1, 'Signal cannot be empty-').max(280, 'Signal must be 280 characters or less.'),
});

export default function NewSignalForm() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    startTransition(async () => {
      const result = await postSignalAction(values);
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
        // You might want to show the user the filtered text or just clear the form
        // For this example, we'll just clear it.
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

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <Avatar className="h-10 w-10 border">
            <AvatarImage src="https://picsum.photos/seed/104/200/200" alt="Sam K." />
            <AvatarFallback>SK</AvatarFallback>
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
