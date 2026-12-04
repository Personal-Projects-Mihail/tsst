import type { Metadata } from 'next';
import {
  Sparkles,
  MessageCircle,
  Sun,
  Eye,
  BookOpen,
  SlidersHorizontal,
  LifeBuoy,
  Languages,
  Smartphone,
  UserCheck,
  Users,
  Info,
  ExternalLink,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import {
  APP_PLAY_STORE_URL,
  APP_STORE_URL,
  EMPOWERME_SITE_URL,
  EMPOWERME_SURVEY_URL,
} from '@/lib/app-links';

export const metadata: Metadata = {
  title: 'EmpowerMe: Our AI Digital Output | TSST',
  description:
    'EmpowerMe is a free, multilingual AI companion from the Erasmus+ project TSST that helps young people care for their well-being and overcome self-stigma.',
};

const FEATURES = [
  {
    icon: MessageCircle,
    title: 'Talk it through',
    description:
      'A supportive AI chat that listens without judgement and answers from the knowledge base created in the TSST project. It replies in your own language.',
  },
  {
    icon: Sun,
    title: 'Check in on your well-being',
    description:
      'A short WHO-5 Well-Being Index check-in, with your results saved over time so you can notice how you are doing.',
  },
  {
    icon: Eye,
    title: 'Reflect on self-stigma',
    description: 'Gentle reflection prompts that help you notice the thoughts you hold about yourself.',
  },
  {
    icon: BookOpen,
    title: 'Learn step by step',
    description:
      'Knowledge Hub cards on self-stigma, weekly micro-modules and an ACT toolbox with small, practical exercises for accepting feelings and taking valued steps.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Make it yours',
    description: 'An optional support profile lets you tell the companion how you like to be supported.',
  },
  {
    icon: LifeBuoy,
    title: 'Find help when it matters',
    description: 'Emergency help contacts for each partner country, always one tap away.',
  },
];

const FACTS = [
  { icon: Languages, value: '6', label: 'languages' },
  { icon: Smartphone, value: 'Free', label: 'on Android and iOS' },
  {
    icon: UserCheck,
    value: 'No account',
    label: 'needed to start; sign in later to keep your history across devices',
  },
];

const LANGUAGES = ['English', 'Türkçe', 'Polski', 'Español', 'Македонски', 'Papiamentu'];

function GooglePlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-current flex-shrink-0">
      <path d="M3.6 1.8 13.5 12l-9.9 10.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1Zm11.3 11.6 2.6 2.6-11.7 6.7 9.1-9.3Zm3.9-2.2 2.8 1.6c.8.5.8 1.6 0 2.1l-2.9 1.6-2.8-2.8 2.9-2.5ZM5.8 1.3l11.7 6.7-2.6 2.6-9.1-9.3Z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-current flex-shrink-0">
      <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.5-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-4.1ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z" />
    </svg>
  );
}

function StoreButtons({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      <a
        href={APP_PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-tsst-primary-dark text-white font-semibold hover:-translate-y-0.5 hover:shadow-lg transition-all motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tsst-primary-dark"
      >
        <GooglePlayIcon />
        Get it on Google Play
      </a>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white text-tsst-primary-dark border-2 border-tsst-primary-dark font-semibold hover:-translate-y-0.5 hover:shadow-lg transition-all motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tsst-primary-dark"
      >
        <AppleIcon />
        Download on the App Store
      </a>
    </div>
  );
}

export default function EmpowerMePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 gradient-hero">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tsst-primary/10 text-tsst-primary-dark text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>TSST Result · AI Digital Output</span>
            </div>
            <h1 className="heading-xl mb-6">
              <span className="text-gradient">EmpowerMe</span>: Our AI Digital Output
            </h1>
            <p className="text-xl text-tsst-text-muted leading-relaxed mb-8">
              A free, multilingual AI companion that helps young people care for their well-being and overcome
              self-stigma.
            </p>
            <StoreButtons />
          </div>
        </div>
      </section>

      {/* Why we built it */}
      <section className="section bg-white">
        <div className="section-container">
          <div className="max-w-3xl">
            <h2 className="heading-lg mb-6">Why we built it</h2>
            <p className="body-lg mb-4">
              Self-stigma means turning society&apos;s negative beliefs about mental health against ourselves. It
              lowers self-esteem, hope and the willingness to ask for help. Youth workers see this every day in the
              young people they support.
            </p>
            <p className="body-lg">
              EmpowerMe brings what the TSST partnership learned about self-stigma, mindfulness and Acceptance and
              Commitment Therapy (ACT) into a tool young people can carry in their pocket and youth workers can use
              in their sessions.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section gradient-subtle">
        <div className="section-container">
          <h2 className="heading-lg mb-4">What you can do with EmpowerMe</h2>
          <p className="body-lg text-tsst-text-muted max-w-3xl mb-10">
            Small, everyday steps toward self-acceptance and well-being, in one place.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <Card key={title} className="card">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-tsst-primary/20 to-tsst-primary-dark/20 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-tsst-primary-dark" />
                  </div>
                  <h3 className="heading-sm mb-2">{title}</h3>
                  <p className="body-sm">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Made for everyone */}
      <section className="section bg-white">
        <div className="section-container">
          <h2 className="heading-lg mb-10">Made for everyone</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FACTS.map(({ icon: Icon, value, label }) => (
              <Card key={value} className="card text-center">
                <CardContent className="p-8">
                  <Icon className="w-8 h-8 text-tsst-primary-dark mx-auto mb-3" />
                  <strong className="block text-3xl font-extrabold text-tsst-primary-dark mb-1">{value}</strong>
                  <span className="body-sm">{label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
          <ul className="flex flex-wrap justify-center gap-2 mt-8" aria-label="Available languages">
            {LANGUAGES.map((lang) => (
              <li key={lang} className="badge">
                {lang}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* For youth workers */}
      <section className="section bg-tsst-text text-white">
        <div className="section-container">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-tsst-accent text-sm font-medium mb-6">
              <Users className="w-4 h-4" />
              <span>For youth workers</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Co-created for youth work</h2>
            <p className="text-lg text-white/80">
              EmpowerMe was co-created with youth workers and young people from{' '}
              <strong className="text-white">Poland, Türkiye, North Macedonia, Spain and Curaçao</strong>. It works
              well in workshops: participants can complete a check-in or a reflection together, then talk about what
              they noticed. Session content can be shared straight from the app.
            </p>
          </div>
        </div>
      </section>

      {/* Please note */}
      <section className="section bg-white">
        <div className="section-container">
          <div className="max-w-3xl border-l-4 border-tsst-primary-dark bg-tsst-card rounded-r-2xl p-6 md:p-8" role="note">
            <div className="flex items-center gap-3 mb-3">
              <Info className="w-6 h-6 text-tsst-primary-dark" />
              <h2 className="heading-sm">Please note</h2>
            </div>
            <p className="body-md">
              EmpowerMe supports well-being. It does not diagnose and does not replace professional care. If you or
              someone you know is in danger, contact local emergency services or use the Emergency Help section in
              the app.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section gradient-subtle">
        <div className="section-container text-center">
          <h2 className="heading-lg mb-8">Try it and tell us what you think</h2>
          <StoreButtons className="justify-center" />
          <div className="mt-8 space-y-2 body-md">
            <p>
              More about the app:{' '}
              <a
                href={EMPOWERME_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-tsst-primary-dark hover:underline"
              >
                empowerme.brightyouthcommunity.org
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </p>
            <p>
              Share your feedback:{' '}
              <a
                href={EMPOWERME_SURVEY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-tsst-primary-dark hover:underline"
              >
                General app feedback survey
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </p>
          </div>
          <p className="body-sm italic text-tsst-text-muted mt-10 max-w-2xl mx-auto">
            EmpowerMe was developed by Parlak Gençlik Topluluğu Derneği (BYC) within the Erasmus+ project TSST:
            Tackling Self Stigma Together.
          </p>
        </div>
      </section>
    </>
  );
}
