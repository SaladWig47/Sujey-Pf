import type { Skill } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';

interface SkillsSectionProps {
  skills: Skill[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section id="skills" className="bg-muted/50">
      <div className="container py-16 md:py-24">
        <h2 className="mb-12 text-center font-headline text-3xl font-bold md:text-4xl">
          My Skills
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {skills.map(({ name, icon: Icon }) => (
            <Card key={name} className="flex flex-col items-center justify-center p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <CardContent className="flex flex-col items-center gap-4 p-0">
                {Icon && <Icon className="h-10 w-10 text-accent" />}
                <p className="font-semibold">{name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
