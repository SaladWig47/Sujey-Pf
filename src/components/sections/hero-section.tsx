import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section id="hero" className="container grid min-h-[calc(100vh-5rem)] items-center gap-8 py-12 md:grid-cols-2 lg:py-24">
      <div className="flex flex-col items-start gap-6">
        <h1 className="font-headline text-4xl font-bold !leading-tight md:text-6xl">
          Crafting Digital Experiences That Inspire
        </h1>
        <p className="text-lg text-muted-foreground md:text-xl">
          Hi, I&apos;m a passionate developer and designer dedicated to building beautiful, functional, and user-centric web applications. Welcome to my creative space.
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="#projects">View My Work</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#contact">Get In Touch</Link>
          </Button>
        </div>
      </div>
      <div className="relative hidden h-full min-h-[400px] w-full items-center justify-center md:flex">
        <Image 
            src="https://placehold.co/600x600.png" 
            alt="Hero image" 
            width={500}
            height={500}
            className="rounded-full object-cover shadow-2xl"
            data-ai-hint="abstract geometric"
        />
        <div className="absolute inset-0 -z-10 rounded-full bg-primary/10 blur-3xl"></div>
      </div>
    </section>
  );
}
