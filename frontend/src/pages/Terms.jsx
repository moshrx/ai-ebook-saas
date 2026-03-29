import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const Terms = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
          
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 mb-6">
              Last updated: March 26, 2026
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-600 mb-4">
                By accessing or using PageBind (&quot;Service&quot;), you agree to be bound by these Terms of 
                Service (&quot;Terms&quot;). If you disagree with any part of the terms, you may not access the Service.
              </p>
              <p className="text-gray-600">
                These Terms apply to all visitors, users, and others who access or use the Service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Description of Service</h2>
              <p className="text-gray-600 mb-4">
                PageBind is an AI-powered platform that allows users to format and structure text content 
                into professional ebook formats. The Service includes:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-4 space-y-1">
                <li>AI-powered text parsing and structuring</li>
                <li>Professional ebook templates</li>
                <li>PDF generation and export</li>
                <li>File upload and processing capabilities</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Eligibility</h2>
              <p className="text-gray-600 mb-4">
                You must be at least 13 years old to use the Service. If you are using the Service on 
                behalf of an organization, you represent and warrant that you have authority to bind 
                that organization to these Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. User Accounts</h2>
              
              <h3 className="text-lg font-medium text-gray-900 mb-2">4.1 Registration</h3>
              <p className="text-gray-600 mb-4">
                To access certain features of the Service, you must register for an account. You agree 
                to provide accurate, current, and complete information during registration.
              </p>

              <h3 className="text-lg font-medium text-gray-900 mb-2">4.2 Account Security</h3>
              <p className="text-gray-600 mb-4">
                You are responsible for safeguarding the password and for all activities that occur 
                under your account. You agree to notify us immediately of any unauthorized use of your account.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Acceptable Use</h2>
              <p className="text-gray-600 mb-4">You agree not to use the Service to:</p>
              <ul className="list-disc list-inside text-gray-600 mb-4 space-y-1">
                <li>Create, upload, or distribute content that violates any laws</li>
                <li>Infringe on intellectual property rights of others</li>
                <li>Upload malicious files or malware</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Use the Service in any way that could damage or impair its functionality</li>
                <li>Reverse engineer or attempt to extract our source code</li>
                <li>Resell or redistribute the Service without authorization</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Content Ownership</h2>
              
              <h3 className="text-lg font-medium text-gray-900 mb-2">6.1 Your Content</h3>
              <p className="text-gray-600 mb-4">
                You retain all rights to the content you upload or create using our Service. By using 
                the Service, you grant us a limited license to process your content solely for the 
                purpose of providing the Service to you.
              </p>

              <h3 className="text-lg font-medium text-gray-900 mb-2">6.2 Generated Content</h3>
              <p className="text-gray-600 mb-4">
                You own the formatted ebooks and PDFs generated through our Service. We claim no 
                ownership rights over your final output.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Payment Terms</h2>
              
              <h3 className="text-lg font-medium text-gray-900 mb-2">7.1 Subscription Plans</h3>
              <p className="text-gray-600 mb-4">
                Some features of the Service require payment. By selecting a paid plan, you agree to 
                pay all fees in accordance with the billing terms presented at the time of purchase.
              </p>

              <h3 className="text-lg font-medium text-gray-900 mb-2">7.2 Refunds</h3>
              <p className="text-gray-600 mb-4">
                We offer a 14-day money-back guarantee for paid subscriptions. If you&apos;re not satisfied 
                with the Service, contact us within 14 days of your purchase for a full refund.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Service Availability</h2>
              <p className="text-gray-600 mb-4">
                We strive to keep the Service available, but we do not guarantee uninterrupted access. 
                We may modify, suspend, or discontinue any part of the Service at any time.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Termination</h2>
              <p className="text-gray-600 mb-4">
                We may terminate or suspend your account immediately, without prior notice or liability, 
                for any reason, including breach of these Terms. Upon termination, your right to use the 
                Service will immediately cease.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Disclaimer of Warranties</h2>
              <p className="text-gray-600 mb-4">
                The Service is provided on an &quot;as is&quot; and &quot;as available&quot; basis. We disclaim all 
                warranties of any kind, whether express or implied, including merchantability, fitness 
                for a particular purpose, and non-infringement.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Limitation of Liability</h2>
              <p className="text-gray-600 mb-4">
                In no event shall PageBind, its directors, employees, or agents be liable for any 
                indirect, incidental, special, consequential, or punitive damages arising out of or 
                relating to your use of the Service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Indemnification</h2>
              <p className="text-gray-600 mb-4">
                You agree to defend, indemnify, and hold harmless PageBind from any claims, damages, 
                liabilities, and expenses arising from your use of the Service or violation of these Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">13. Changes to Terms</h2>
              <p className="text-gray-600 mb-4">
                We reserve the right to modify these Terms at any time. We will notify users of any 
                material changes via email or through the Service. Your continued use of the Service 
                after changes constitutes acceptance of the updated Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">14. Governing Law</h2>
              <p className="text-gray-600 mb-4">
                These Terms are governed by the laws of the jurisdiction where PageBind operates, 
                without regard to conflict of law principles.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">15. Contact Information</h2>
              <p className="text-gray-600">
                Questions about the Terms of Service should be sent to:{" "}
                <a href="mailto:peiwebstudio@gmail.com" className="text-blue-600 hover:underline">
                  peiwebstudio@gmail.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;
