import type { Experience } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Briefcase, Users } from 'lucide-react';

interface ExperienceSectionProps {
  experiences: Experience[];
}

const ExperienceTimeline = ({ experiences, icon: Icon }: { experiences: Experience[], icon: React.ElementType }) => {
  if (experiences.length === 0) return null;

  return (
    <div className="relative">
      <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border"></div>
      {experiences.map((exp, index) => (
        <div key={exp.id} className="group relative mb-8 flex items-center md:mb-12">
          <div className={`flex w-full items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
            <div className="w-full md:w-5/12">
              <Card className="transition-all duration-300 group-hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="text-primary">{exp.role}</CardTitle>
                  <CardDescription>
                    {exp.company} | {exp.period}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{exp.description}</p>
                </CardContent>
              </Card>
            </div>
          </div>
          <div className="absolute left-1/2 z-10 -translate-x-1/2 transform rounded-full bg-background p-2 ring-8 ring-background">
             <Icon className="h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-125" />
          </div>
        </div>
      ))}
    </div>
  );
};


export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  const professionalExperiences = experiences.filter(e => e.type === 'professional').sort((a,b) => new Date(b.period.split(' - ')[0]).getTime() - new Date(a.period.split(' - ')[0]).getTime());
  const volunteerExperiences = experiences.filter(e => e.type === 'volunteer').sort((a,b) => new Date(b.period.split(' - ')[0]).getTime() - new Date(a.period.split(' - ')[0]).getTime());

  return (
    <section id="experience" className="container py-16 md:py-24">
      <div className="mb-16 space-y-12">
        {professionalExperiences.length > 0 && (
          <div>
            <h2 className="mb-12 text-center font-headline text-3xl font-bold md:text-4xl">
              Professional Experience
            </h2>
            <ExperienceTimeline experiences={professionalExperiences} icon={Briefcase} />
          </div>
        )}

        {volunteerExperiences.length > 0 && (
          <div>
            <h2 className="mb-12 text-center font-headline text-3xl font-bold md:text-4xl">
              Volunteer & Academic Roles
            </h2>
            <ExperienceTimeline experiences={volunteerExperiences} icon={Users} />
          </div>
        )}
      </div>
    </section>
  );
}
