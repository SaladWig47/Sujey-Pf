import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

export function AboutSection() {
  return (
    <section id="about" className="bg-muted/50">
      <div className="container grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
        <div className="relative h-full min-h-[300px] w-full overflow-hidden rounded-lg md:min-h-[400px]">
             <Image
                src="https://drive.google.com/file/d/1LfDirizkUzgfay8v2XT3nqHsg9MsQqP8/view?usp=drive_link"
                alt="Portrait of the portfolio owner"
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                data-ai-hint="professional portrait"
              />
        </div>
        <div className="flex flex-col items-start gap-4">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">About Me</h2>
          <p className="text-muted-foreground">
            My academic journey, paired with hands-on experience in frontend development and team-based projects, has inspired me to pursue a Master’s in Engineering Management (MEM). I’m drawn to roles that bridge the gap between technology and business — whether it's managing cross-functional teams, aligning product goals, or optimizing project execution.
          </p>
          <p className="text-muted-foreground">
            When I&apos;m not coding, you can find me exploring new technologies, contributing to open-source projects, or enjoying a good cup of coffee. I am always eager to learn and take on new challenges.
          </p>
        </div>
      </div>
    </section>
  );
}
