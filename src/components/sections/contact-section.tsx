"use client";

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Mail, Phone } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="container py-16 text-center md:py-24 bg-muted/50">
      <h2 className="mb-8 font-headline text-3xl font-bold md:text-4xl">Get In Touch</h2>
      <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
        I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of an amazing team. Feel free to reach out to me.
      </p>
      
      <Dialog>
        <DialogTrigger asChild>
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            Show Contact Info
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Contact Information</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center gap-4">
              <Mail className="h-5 w-5 text-primary" />
              <a href="mailto:vigramsujey@gmail.com" className="text-sm text-foreground hover:underline">
                vigramsujey@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="h-5 w-5 text-primary" />
              <a href="tel:+919566955259" className="text-sm text-foreground hover:underline">
                +91-9566955259
              </a>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
