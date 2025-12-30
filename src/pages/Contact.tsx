import { Helmet } from 'react-helmet-async';
import { Layout } from '@/components/layout/Layout';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';

const PHONE_NUMBER = '03010209887';
const WHATSAPP_NUMBER = '923010209887'; // International format without +

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Invalid email address').max(255, 'Email must be less than 255 characters'),
  message: z.string().trim().min(1, 'Message is required').max(1000, 'Message must be less than 1000 characters'),
});

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const handleWhatsAppContact = () => {
    const text = encodeURIComponent('Hello! I would like to get in touch with F1 Racing.');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = contactSchema.safeParse(formData);
    
    if (!result.success) {
      const fieldErrors: { name?: string; email?: string; message?: string } = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof typeof fieldErrors;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    
    setErrors({});
    
    // Send via WhatsApp with form data
    const whatsappMessage = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`, '_blank');
    
    toast.success('Redirecting to WhatsApp...');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <Layout>
      <Helmet>
        <title>Contact Us | F1 Racing</title>
        <meta name="description" content="Get in touch with F1 Racing. Contact us via WhatsApp or send us a message." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="absolute inset-0 racing-gradient opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(225,6,0,0.15),transparent_70%)]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 
                           text-primary text-sm font-medium uppercase tracking-wider mb-6">
              Get In Touch
            </span>
            <h1 className="font-racing text-4xl md:text-5xl lg:text-6xl uppercase tracking-wider mb-6">
              Contact <span className="text-primary">Us</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Have questions about F1 Racing? We're here to help. Reach out to us via WhatsApp for the fastest response.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="font-racing text-2xl md:text-3xl uppercase tracking-wider mb-6">
                  Let's <span className="text-primary">Connect</span>
                </h2>
                <p className="text-muted-foreground">
                  Whether you have questions about our services, want to discuss partnerships, 
                  or just want to talk racing, we'd love to hear from you.
                </p>
              </div>

              {/* WhatsApp CTA */}
              <button
                onClick={handleWhatsAppContact}
                className="w-full group relative overflow-hidden rounded-lg bg-gradient-to-r from-green-600 to-green-500 
                         p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-green-500/25"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-400 opacity-0 
                              group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                    <MessageCircle className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-white/80 text-sm font-medium">Chat with us on</p>
                    <p className="text-white text-xl font-racing tracking-wider">WhatsApp</p>
                  </div>
                  <Send className="w-6 h-6 text-white ml-auto transform group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              {/* Contact Cards */}
              <div className="grid gap-4">
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="flex items-center gap-4 p-5 rounded-lg bg-card border border-border/50 
                           hover:border-primary/50 hover:bg-card/80 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center 
                                group-hover:bg-primary/20 transition-colors">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Phone</p>
                    <p className="text-foreground font-medium">{PHONE_NUMBER}</p>
                  </div>
                </a>

                <a
                  href="mailto:info@f1racing.com"
                  className="flex items-center gap-4 p-5 rounded-lg bg-card border border-border/50 
                           hover:border-primary/50 hover:bg-card/80 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center 
                                group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Email</p>
                    <p className="text-foreground font-medium">info@f1racing.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-5 rounded-lg bg-card border border-border/50">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Location</p>
                    <p className="text-foreground font-medium">Pakistan</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-transparent rounded-2xl blur-xl" />
              <div className="relative bg-card border border-border/50 rounded-xl p-6 md:p-8">
                <h3 className="font-racing text-xl uppercase tracking-wider mb-6">
                  Send a <span className="text-primary">Message</span>
                </h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-muted-foreground mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-secondary border border-border/50 
                               focus:border-primary focus:ring-1 focus:ring-primary outline-none 
                               transition-all duration-300 text-foreground placeholder:text-muted-foreground"
                      placeholder="Enter your name"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-secondary border border-border/50 
                               focus:border-primary focus:ring-1 focus:ring-primary outline-none 
                               transition-all duration-300 text-foreground placeholder:text-muted-foreground"
                      placeholder="Enter your email"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-muted-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg bg-secondary border border-border/50 
                               focus:border-primary focus:ring-1 focus:ring-primary outline-none 
                               transition-all duration-300 text-foreground placeholder:text-muted-foreground resize-none"
                      placeholder="Type your message here..."
                    />
                    {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-racing py-4 rounded-lg font-racing text-lg uppercase tracking-wider 
                             flex items-center justify-center gap-2 group"
                  >
                    Send via WhatsApp
                    <MessageCircle className="w-5 h-5 transform group-hover:scale-110 transition-transform" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
