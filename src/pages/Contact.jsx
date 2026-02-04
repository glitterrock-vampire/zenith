import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Instagram, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import Footer from '@/components/shared/Footer';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success('Message sent! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#E8F0E8] to-white pt-24 pb-16">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-[#7A9B7A] text-sm tracking-[0.3em] mb-3">連絡</p>
            <h1 className="text-4xl md:text-6xl font-light text-[#3A5A3A] mb-4">
              Get in <span className="font-serif italic">Touch</span>
            </h1>
            <p className="text-[#6A8A6A] text-lg font-light">
              Questions about our teas? Want to place a wholesale order? 
              We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-light text-[#3A5A3A] mb-8">
                Visit Us in <span className="font-serif italic">Kingston</span>
              </h2>

              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E8F0E8] rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#5A7A5A]" />
                  </div>
                  <div>
                    <h3 className="text-[#3A5A3A] font-medium mb-1">Location</h3>
                    <p className="text-[#6A8A6A] font-light">
                      123 Hope Road<br />
                      Kingston 6, Jamaica 🇯🇲
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E8F0E8] rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#5A7A5A]" />
                  </div>
                  <div>
                    <h3 className="text-[#3A5A3A] font-medium mb-1">Email</h3>
                    <a href="mailto:hello@chatea.jm" className="text-[#5A7A5A] hover:text-[#3A5A3A] transition-colors">
                      hello@chatea.jm
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E8F0E8] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-[#5A7A5A]" />
                  </div>
                  <div>
                    <h3 className="text-[#3A5A3A] font-medium mb-1">Phone</h3>
                    <a href="tel:+18761234567" className="text-[#5A7A5A] hover:text-[#3A5A3A] transition-colors">
                      +1 (876) 123-4567
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E8F0E8] rounded-full flex items-center justify-center flex-shrink-0">
                    <Instagram className="w-5 h-5 text-[#5A7A5A]" />
                  </div>
                  <div>
                    <h3 className="text-[#3A5A3A] font-medium mb-1">Instagram</h3>
                    <a href="#" className="text-[#5A7A5A] hover:text-[#3A5A3A] transition-colors">
                      @chatea.jm
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-[#F5F9F4] rounded-2xl p-6">
                <h3 className="text-[#3A5A3A] font-medium mb-4">Shop Hours</h3>
                <div className="space-y-2 text-[#6A8A6A]">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>10:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>11:00 AM - 4:00 PM</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-[#FAFCFA] rounded-2xl p-8">
                <h2 className="text-2xl font-light text-[#3A5A3A] mb-6">
                  Send a <span className="font-serif italic">Message</span>
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="name" className="text-[#5A7A5A]">Name</Label>
                      <Input 
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="mt-1.5 border-[#D5E5D5] focus:border-[#7A9B7A] focus:ring-[#7A9B7A]"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-[#5A7A5A]">Email</Label>
                      <Input 
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                        className="mt-1.5 border-[#D5E5D5] focus:border-[#7A9B7A] focus:ring-[#7A9B7A]"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="subject" className="text-[#5A7A5A]">Subject</Label>
                    <Input 
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="What's this about?"
                      className="mt-1.5 border-[#D5E5D5] focus:border-[#7A9B7A] focus:ring-[#7A9B7A]"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-[#5A7A5A]">Message</Label>
                    <Textarea 
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us more..."
                      rows={5}
                      className="mt-1.5 border-[#D5E5D5] focus:border-[#7A9B7A] focus:ring-[#7A9B7A] resize-none"
                      required
                    />
                  </div>

                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#5A7A5A] hover:bg-[#4A6A4A] text-white py-6 rounded-full"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}