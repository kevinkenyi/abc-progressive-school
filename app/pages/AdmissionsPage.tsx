import { useState } from 'react';
import { Eyebrow } from '../components/Eyebrow';
import { FormInput } from '../components/FormInput';
import { Button } from '../components/Button';
import { Download } from 'lucide-react';
import { submitAdmissionsEnquiry } from '../lib/api';

export function AdmissionsPage() {
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    classLevel: '',
    phone: ''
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
      const response = await submitAdmissionsEnquiry(formData);
      
      if (response.success) {
        setSubmitStatus('success');
        setFormData({ parentName: '', childName: '', classLevel: '', phone: '' });
      } else {
        setSubmitStatus('error');
        setErrorMessage(response.error || 'Failed to submit enquiry. Please try again.');
      }
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage('Network error. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const requirements = [
    'Child\'s birth certificate (original or certified copy)',
    'Two recent passport-size photographs',
    'Previous school reports (if applicable)',
    'Immunization records',
    'Parent/guardian national ID or passport copy'
  ];

  const fees = [
    { item: 'Registration fee (one-time)', amount: '5,000 SSP' },
    { item: 'Tuition per term (3 terms per year)', amount: '12,000 SSP' },
    { item: 'Books and materials per term', amount: '2,500 SSP' },
    { item: 'Exam fees per term', amount: '1,500 SSP' },
    { item: 'Total per term', amount: '16,000 SSP', highlight: true }
  ];

  return (
    <div>
      {/* Intro Hero */}
      <section className="bg-[#F5F6F8] border-b border-[#DDE3EC]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
          <div className="max-w-4xl">
            <Eyebrow>ADMISSIONS</Eyebrow>
            <h1 className="text-[48px] lg:text-[72px] mb-8" style={{ fontWeight: 300, lineHeight: 1.1 }}>
              Join the <span style={{ fontWeight: 600 }}>ABC Progressive</span> community
            </h1>
            <p className="text-[18px] text-[#555555] leading-relaxed max-w-2xl">
              We welcome families from across Juba and Thongpiny. Our admissions process is straightforward, transparent, and designed to ensure the right fit for your child.
            </p>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <Eyebrow>START HERE</Eyebrow>
            <h2 className="text-[36px] lg:text-[42px] mb-6" style={{ fontWeight: 300 }}>
              Submit your enquiry
            </h2>
            <p className="text-[15px] text-[#555555] leading-relaxed mb-8">
              Complete this short form and our admissions team will contact you within 2 business days to schedule a campus visit and provide further information.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <FormInput 
                label="Parent/Guardian Name"
                type="text"
                required
                value={formData.parentName}
                onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                disabled={isSubmitting}
              />
              <FormInput 
                label="Child's Name"
                type="text"
                required
                value={formData.childName}
                onChange={(e) => setFormData({...formData, childName: e.target.value})}
                disabled={isSubmitting}
              />
              <FormInput 
                label="Class Applying For (e.g., P1, P2, etc.)"
                type="text"
                required
                value={formData.classLevel}
                onChange={(e) => setFormData({...formData, classLevel: e.target.value})}
                disabled={isSubmitting}
              />
              <FormInput 
                label="Phone Number"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                disabled={isSubmitting}
              />
              
              {submitStatus === 'success' && (
                <div className="p-4 bg-green-50 border border-green-200 text-green-800 text-[14px]">
                  Thank you for your enquiry. We will contact you within 2 business days.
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
                {isSubmitting ? 'Submitting...' : 'Submit enquiry'}
              </Button>
            </form>
          </div>

          <div>
            <Eyebrow>REQUIREMENTS</Eyebrow>
            <h2 className="text-[36px] lg:text-[42px] mb-6" style={{ fontWeight: 300 }}>
              What you'll need
            </h2>
            <p className="text-[15px] text-[#555555] leading-relaxed mb-8">
              When you visit the campus to complete registration, please bring the following documents:
            </p>

            <ul className="space-y-3">
              {requirements.map((requirement, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#C8A84B] mt-2 flex-shrink-0"></span>
                  <span className="text-[15px] text-[#1a1a1a]">{requirement}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="bg-[#F5F6F8]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
          <div className="max-w-3xl mx-auto">
            <Eyebrow>FEE STRUCTURE</Eyebrow>
            <h2 className="text-[36px] lg:text-[42px] mb-6" style={{ fontWeight: 300 }}>
              Transparent pricing
            </h2>
            <p className="text-[15px] text-[#555555] leading-relaxed mb-12">
              Our fees are competitive and transparent. We operate on a three-term academic year (January-April, May-August, September-December).
            </p>

            <div className="bg-white border border-[#DDE3EC]">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#DDE3EC]">
                      <th className="text-left px-6 py-4 text-[12px] text-[#C8A84B] uppercase tracking-wider" style={{ fontWeight: 600 }}>
                        Item
                      </th>
                      <th className="text-right px-6 py-4 text-[12px] text-[#C8A84B] uppercase tracking-wider" style={{ fontWeight: 600 }}>
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {fees.map((fee, index) => (
                      <tr 
                        key={index} 
                        className={`border-b border-[#DDE3EC] last:border-b-0 ${fee.highlight ? 'bg-[#E8F1FB]' : ''}`}
                      >
                        <td className={`px-6 py-4 text-[15px] ${fee.highlight ? 'font-semibold' : ''}`}>
                          {fee.item}
                        </td>
                        <td className={`px-6 py-4 text-[15px] text-right ${fee.highlight ? 'font-semibold text-[#1A5CB8]' : ''}`}>
                          {fee.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="text-[13px] text-[#555555] mt-6 leading-relaxed">
              * Fees are subject to annual review. Sibling discounts available for families with multiple children enrolled.
            </p>
          </div>
        </div>
      </section>

      {/* Downloadable Form CTA */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="bg-[#0E2D5B] text-white px-8 lg:px-16 py-16 text-center">
          <Download size={48} className="mx-auto mb-6 text-[#C8A84B]" />
          <h3 className="text-[32px] lg:text-[36px] mb-4" style={{ fontWeight: 300 }}>
            Prefer a paper form?
          </h3>
          <p className="text-[16px] text-[#E8F1FB] mb-8 max-w-2xl mx-auto">
            Download our registration form, fill it out at home, and bring it to the school office during business hours (Monday-Friday, 8:00 AM - 4:00 PM).
          </p>
          <Button variant="gold">
            Download registration form (PDF)
          </Button>
        </div>
      </section>
    </div>
  );
}
