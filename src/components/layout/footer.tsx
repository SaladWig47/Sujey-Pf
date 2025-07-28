import Link from 'next/link';
import { socialLinks } from '@/lib/data';
import { Logo } from '@/components/icons/logo';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="bg-muted/50">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold text-primary">
              Sujey Vigram 😊
            </span>
          </Link>
          <div className="flex items-center gap-2">
            {socialLinks.map(({ name, icon: Icon, url }) => (
              <Button key={name} variant="ghost" size="icon" asChild>
                <Link href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
                  <Icon className="h-5 w-5" />
                </Link>
              </Button>
            ))}
          </div>
        </div>
        <div className="mt-6 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Sujey Vigram. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
