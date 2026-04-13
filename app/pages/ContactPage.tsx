import { useState } from 'react';
import { Eyebrow } from '../components/Eyebrow';
import { FormInput } from '../components/FormInput';
import { Button } from '../components/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { submitContactForm } from '../lib/api';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const response = await submitContactForm(formData);
      
      if (response.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
        setErrorMessage(response.error || 'Failed to submit form. Please try again.');
      }
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage('Network error. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Intro Hero */}
      <section className="bg-[#F5F6F8] border-b border-[#DDE3EC]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
          <div className="max-w-4xl">
            <Eyebrow>CONTACT</Eyebrow>
            <h1 className="text-[48px] lg:text-[72px] mb-8" style={{ fontWeight: 300, lineHeight: 1.1 }}>
              Get in <span style={{ fontWeight: 600 }}>touch</span>
            </h1>
            <p className="text-[18px] text-[#555555] leading-relaxed max-w-2xl">
              Have a question about ABC Progressive School? We're here to help. Visit us, call us, or send us a message using the form below.
            </p>
          </div>
        </div>
      </section>

      {/* Split Section */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Contact Info */}
          <div>
            <Eyebrow>VISIT US</Eyebrow>
            <h2 className="text-[36px] lg:text-[42px] mb-12" style={{ fontWeight: 300 }}>
              School information
            </h2>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E8F1FB] flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-[#1A5CB8]" />
                </div>
                <div>
                  <h4 className="text-[16px] mb-2" style={{ fontWeight: 600 }}>
                    Our Address
                  </h4>
                  <p className="text-[15px] text-[#555555] leading-relaxed">
                    ABC Progressive School<br />
                    Thongpiny Area<br />
                    Juba, South Sudan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E8F1FB] flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-[#1A5CB8]" />
                </div>
                <div>
                  <h4 className="text-[16px] mb-2" style={{ fontWeight: 600 }}>
                    Phone
                  </h4>
                  <p className="text-[15px] text-[#555555]">
                    +211 xxx xxx xxx<br />
                    +211 xxx xxx xxx (Alternative)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E8F1FB] flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-[#1A5CB8]" />
                </div>
                <div>
                  <h4 className="text-[16px] mb-2" style={{ fontWeight: 600 }}>
                    Email
                  </h4>
                  <p className="text-[15px] text-[#555555]">
                    hello@abcprogressive.edu.ss<br />
                    admissions@abcprogressive.edu.ss
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E8F1FB] flex items-center justify-center flex-shrink-0">
                  <Clock size={20} className="text-[#1A5CB8]" />
                </div>
                <div>
                  <h4 className="text-[16px] mb-2" style={{ fontWeight: 600 }}>
                    Office Hours
                  </h4>
                  <p className="text-[15px] text-[#555555] leading-relaxed">
                    Monday - Friday: 8:00 AM - 4:00 PM<br />
                    Saturday: 9:00 AM - 1:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-12 bg-[#E8F1FB] aspect-video flex items-center justify-center border border-[#DDE3EC]">
              <div className="text-center text-[#555555]">
                <MapPin size={48} className="mx-auto mb-3 text-[#1A5CB8]" />
                <p className="text-[14px]">Map Placeholder</p>
                <p className="text-[12px]">Thongpiny, Juba</p>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div>
            <Eyebrow>SEND A MESSAGE</Eyebrow>
            <h2 className="text-[36px] lg:text-[42px] mb-6" style={{ fontWeight: 300 }}>
              Quick contact
            </h2>
            <p className="text-[15px] text-[#555555] leading-relaxed mb-8">
              Have a general question? Fill out the form below and we'll get back to you within 1-2 business days.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <FormInput 
                label="Your Name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                disabled={isSubmitting}
              />
              <FormInput 
                label="Email Address"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                disabled={isSubmitting}
              />
              <FormInput 
                label="Message"
                multiline
                rows={6}
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                disabled={isSubmitting}
              />
              
              {submitStatus === 'success' && (
                <div className="p-4 bg-green-50 border border-green-200 text-green-800 text-[14px]">
                  Thank you for your message. We will respond within 1-2 business days.
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-[14px]">
                  {errorMessage}
                </div>
              )}
              
              <Button 
                variant="gold" 
                type="submit" 
                className="w-full mt-6"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send message'}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0E2D5B] text-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-[32px] lg:text-[36px] mb-4" style={{ fontWeight: 300 }}>
              Ready to schedule a campus visit?
            </h3>
            <p className="text-[16px] text-[#E8F1FB] mb-8">
              The best way to understand ABC Progressive is to see it in action. Book a tour today.
            </p>
            <Button variant="gold" href="/admissions">
              Schedule a visit
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
