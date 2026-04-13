import { useState } from 'react';
import { Eyebrow } from '../components/Eyebrow';
import { FormInput } from '../components/FormInput';
import { Button } from '../components/Button';
import { Lock, AlertCircle } from 'lucide-react';

export function PortalPage() {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [showInfo, setShowInfo] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowInfo(true);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#F5F6F8] py-20">
      <div className="w-full max-w-md px-6">
        <div className="bg-white border border-[#DDE3EC] p-8 lg:p-12">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-[#0E2D5B] flex items-center justify-center mx-auto mb-4">
              <Lock size={28} className="text-white" />
            </div>
            <Eyebrow className="justify-center">STAFF ONLY</Eyebrow>
            <h1 className="text-[32px] mb-2" style={{ fontWeight: 300 }}>
              Staff Portal
            </h1>
            <p className="text-[14px] text-[#555555]">
              Login to access internal resources
            </p>
          </div>

          {showInfo && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded">
              <div className="flex items-start gap-3">
                <AlertCircle size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-[13px] text-blue-900">
                  <p className="font-semibold mb-2">Portal Not Yet Deployed</p>
                  <p className="mb-2">
                    The staff portal (Gibbon) needs to be set up on a server first.
                  </p>
                  <p className="text-[12px]">
                    See <span className="font-mono bg-blue-100 px-1">docs/GIBBON_SETUP_GUIDE.md</span> for installation instructions.
                  </p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput 
              label="Username"
              type="text"
              required
              value={credentials.username}
              onChange={(e) => setCredentials({...credentials, username: e.target.value})}
              placeholder="Enter your username"
            />
            <FormInput 
              label="Password"
              type="password"
              required
              value={credentials.password}
              onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              placeholder="Enter your password"
            />
            <Button variant="gold" type="submit" className="w-full mt-6">
              Login
            </Button>
          </form>

          <div className="mt-6 text-center">
            <a href="#" className="text-[13px] text-[#1A5CB8] hover:underline">
              Forgot password?
            </a>
          </div>
        </div>

        <div className="mt-6 p-4 bg-white border border-[#DDE3EC] rounded">
          <h3 className="text-[14px] font-semibold mb-2 text-[#0E2D5B]">
            Demo Mode
          </h3>
          <p className="text-[12px] text-[#555555] mb-3">
            This is a demo login page. To enable the full staff portal:
          </p>
          <ol className="text-[12px] text-[#555555] space-y-1 list-decimal list-inside">
            <li>Set up a server (DigitalOcean, AWS, etc.)</li>
            <li>Install Gibbon school management system</li>
            <li>Configure domain: portal.abcprogressiveschool.com</li>
            <li>Update PortalPage.tsx to redirect to your domain</li>
          </ol>
          <p className="text-[11px] text-[#888888] mt-3">
            See <span className="font-mono">SETUP_GUIDE.md</span> for complete instructions.
          </p>
        </div>

        <p className="text-center text-[12px] text-[#555555] mt-6">
          For technical support, contact IT at it@abcprogressive.edu.ss
        </p>
      </div>
    </div>
  );
}
