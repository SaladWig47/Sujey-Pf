import type { Language } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe } from 'lucide-react';

interface LanguagesSectionProps {
  languages: Language[];
}

export function LanguagesSection({ languages }: LanguagesSectionProps) {
  return (
    <section id="languages" className="container py-16 md:py-24">
      <h2 className="mb-12 text-center font-headline text-3xl font-bold md:text-4xl">
        Languages
      </h2>
      <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
        {languages.map((lang) => (
          <Card key={lang.name}>
            <CardHeader>
                <CardTitle className="font-headline text-xl">{lang.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{lang.proficiency}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
