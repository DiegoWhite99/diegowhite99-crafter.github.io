import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import emailjs from 'emailjs-com';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { portfolioConfig } from '@/config/portfolio';
import { Mail, MapPin, Phone, Github, Linkedin } from 'lucide-react';
import { Reveal, SectionHeader, trackSpotlight } from '@/components/motion';

export function Contact() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const { contact } = portfolioConfig;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { name, email, message } = formData;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      toast({
        title: 'Error',
        description: 'Email service not configured. Configure EmailJS keys in env.',
      });
      return;
    }

    const templateParams = {
      from_name: name,
      from_email: email,
      to_email: 'diegofer.cas.99@gmail.com',
      message: message
    };

    try {
      setIsSubmitting(true);
      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      toast({
        title: t('contact.success'),
        description: t('contact.successDescription'),
      });

      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      toast({
        title: 'Error',
        description: t('contact.error') || 'No se pudo enviar el mensaje. Intenta de nuevo.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: t('contact.emailLabel'),
      value: contact.email,
      href: `mailto:${contact.email}`
    },
    {
      icon: MapPin,
      label: t('contact.locationLabel'),
      value: contact.location,
      href: null
    },
    {
      icon: Phone,
      label: t('contact.phoneLabel'),
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s/g, '')}`
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: t('contact.githubLabel'),
      href: contact.social.github
    },
    {
      icon: Linkedin,
      label: t('contact.linkedinLabel'),
      href: contact.social.linkedin
    }
  ];

  return (
    <section id="contact" className="blueprint py-24 md:py-32" onPointerMove={trackSpotlight}>
      <div className="container mx-auto px-6">
        <SectionHeader title={t('contact.title')} lead={t('contact.description')} />
        <div className="mx-auto mt-14 grid max-w-5xl gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)]">
          <Reveal className="rounded-[1.75rem] bg-background p-7 md:p-9">
            <ul className="space-y-2">
              {contactInfo.map(({ icon: Icon, label, value, href }) => {
                const body = (
                  <>
                    <span className="icon-tile">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-[0.875rem] text-muted-foreground">{label}</span>
                      <span className="block break-all font-semibold">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} className="group flex items-center gap-4 rounded p-2 -mx-2 transition-colors hover:bg-surface">
                        {body}
                      </a>
                    ) : (
                      <div className="group flex items-center gap-4 p-2 -mx-2">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <p className="mt-8 text-[0.875rem] text-muted-foreground">{t('contact.followMe')}</p>
            <div className="mt-3 flex gap-3">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="icon-tile hover:-translate-y-0.5"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </Reveal>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-[1.75rem] bg-background p-7 shadow-[0_30px_60px_-30px_hsl(var(--primary)/0.45)] md:p-9"
            {...{
              toolname: 'send_contact_message',
              tooldescription:
                'Send a message to Diego Castelblanco through the portfolio contact form. Requires the sender name, a valid reply email and the message text.',
            }}
          >
            <div>
              <label htmlFor="name" className="mb-2 block text-[0.9375rem] font-semibold">
                {t('contact.name')}
              </label>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="h-12 rounded-xl bg-surface text-base border-transparent focus-visible:bg-background"
                placeholder={t('contact.namePlaceholder')}
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-[0.9375rem] font-semibold">
                {t('contact.email')}
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="h-12 rounded-xl bg-surface text-base border-transparent focus-visible:bg-background"
                placeholder={t('contact.emailPlaceholder')}
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-[0.9375rem] font-semibold">
                {t('contact.message')}
              </label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={6}
                className="resize-y rounded-xl bg-surface text-base border-transparent focus-visible:bg-background"
                placeholder={t('contact.messagePlaceholder')}
              />
            </div>

            <Button type="submit" size="lg" disabled={isSubmitting} className="h-12 w-full rounded-full bg-foreground font-semibold text-background hover:bg-primary hover:text-primary-foreground">
              {isSubmitting ? t('contact.sending') : t('contact.send')}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
