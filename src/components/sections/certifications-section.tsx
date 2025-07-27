import type { Certification } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Award, ExternalLink } from 'lucide-react';

interface CertificationsSectionProps {
  certifications: Certification[];
}

export function CertificationsSection({ certifications }: CertificationsSectionProps) {
  return (
    <section id="certifications" className="bg-muted/50">
      <div className="container py-16 md:py-24">
        <h2 className="mb-12 text-center font-headline text-3xl font-bold md:text-4xl">
          Licenses & Certifications
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <Card key={cert.id} className="flex h-full flex-col">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <CardTitle className="font-headline text-xl">{cert.name}</CardTitle>
                  <Award className="h-8 w-8 text-accent flex-shrink-0" />
                </div>
                <CardDescription>
                  {cert.issuer} | {cert.date}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                {cert.skills && cert.skills.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-2">
                    {cert.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                )}
                <p className="text-sm text-muted-foreground">
                  Credential ID: {cert.credentialId}
                </p>
              </CardContent>
              <div className="p-6 pt-0">
                {cert.credentialUrl && (
                  <Button asChild variant="outline" size="sm">
                    <Link href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">
                      Show Credential
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
