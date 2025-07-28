"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/icons/logo';
import { Button } from '@/components/ui/button';
import { Menu, X, Mail, Phone } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';


const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Languages', href: '#languages' },
  { name: 'Projects', href: '#projects' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const contactDialog = (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost">Contact</Button>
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
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled ? 'bg-background/80 shadow-md backdrop-blur-lg' : 'bg-transparent'
      )}
    >
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-bold text-primary">
            Sujey Vigram 😊
          </span>
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <Button key={item.name} variant="ghost" asChild>
              <Link href={item.href}>{item.name}</Link>
            </Button>
          ))}
          {contactDialog}
        </nav>
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
                <div className="flex flex-col items-center justify-center h-full">
                    <nav className="flex flex-col items-center gap-6">
                        {navItems.map((item) => (
                            <Button key={item.name} variant="link" asChild className="text-xl" onClick={() => setIsMobileMenuOpen(false)}>
                                <Link href={item.href}>{item.name}</Link>
                            </Button>
                        ))}
                         <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="link" className="text-xl">Contact</Button>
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
                    </nav>
                </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
