import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    const historyIndex = window.history.state?.idx;
    if (typeof historyIndex === 'number' && historyIndex > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6">
        <Button
          variant="ghost"
          onClick={handleBack}
          className="mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <h1 className="text-4xl font-medium mb-8">Privacy Policy</h1>

        <div className="prose prose-slate max-w-none space-y-6">
          <p className="text-lg text-muted-foreground">Last updated: 7 December 2026</p>

          <section className="space-y-4">
            <h2 className="text-4xl font-medium">1. Who we are</h2>
            <p className="text-muted-foreground">
              This assessment is provided by Accelerated Growth Consulting Ltd (Company No. 13287032), which is the data controller for the information you enter. Protecht Group does not receive the information you enter unless you tick the contact box (see section 6). Contact: <a href="mailto:zrezvi@gmail.com" className="text-link">zrezvi@gmail.com</a>.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-4xl font-medium">2. What we collect</h2>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>Company details: company name, industry, size, financial year-end and current GRC maturity</li>
              <li>Contact details: email address, and optionally your job title and phone number</li>
              <li>Your answers to the assessment questions and the resulting scores</li>
              <li>Basic usage data collected by our hosting platform's analytics (pages visited and interactions)</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-4xl font-medium">3. How we use it</h2>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>To calculate and show your results and to let you download them</li>
              <li>To send your details and results to the assessment team</li>
              <li>To contact you about your results, only if you have ticked the contact box</li>
              <li>To improve the assessment</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-4xl font-medium">4. Lawful basis</h2>
            <p className="text-muted-foreground">
              We rely on legitimate interests to provide the assessment and to follow up on a business enquiry, and on your consent to contact you about your results where you have ticked the contact box.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-4xl font-medium">5. Where your data is stored</h2>
            <p className="text-muted-foreground">
              Your answers are saved in your browser as you go, so that you can resume. Apart from basic usage data (see section 2), nothing is sent to us until you submit your details to see your full results. A copy of your company profile is kept in your browser on this device until you clear it or start a new assessment. When you complete the assessment, your details and results are stored securely by our hosting provider (Lovable Cloud) and a notification is sent by our email provider (Resend). If you later edit your details, the stored record is updated. We only send a new notification if you newly agree to be contacted.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-4xl font-medium">6. Sharing</h2>
            <p className="text-muted-foreground">
              We do not sell your personal data. Your details are shared with Protecht Group only where you have ticked the contact box. We may share data with service providers who help us run the assessment, and with regulators where the law requires it.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-4xl font-medium">7. How long we keep it</h2>
            <p className="text-muted-foreground">We keep your details for 12 months, unless you ask us to delete them sooner.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-4xl font-medium">8. Your rights</h2>
            <p className="text-muted-foreground">
              Under the UK GDPR you have the right to access, correct or delete your personal data, to object to or restrict its use, to data portability, and to withdraw consent at any time. To exercise these rights, email <a href="mailto:zrezvi@gmail.com" className="text-link">zrezvi@gmail.com</a>. You also have the right to complain to the Information Commissioner's Office (<a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-link">ico.org.uk</a>).
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
