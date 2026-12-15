"use client";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="prose dark:prose-invert max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Privacy Policy
          </h1>

          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Last updated: December 2026
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Information We Collect
          </h2>
          <ul className="list-disc pl-5 text-gray-600 dark:text-gray-400 mb-4">
            <li>Personal information provided through contact forms and inquiries</li>
            <li>Business contact information for B2B communications</li>
            <li>Usage data and analytics for website improvement</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            How We Use Information
          </h2>
          <ul className="list-disc pl-5 text-gray-600 dark:text-gray-400 mb-4">
            <li>Responding to customer inquiries and quote requests</li>
            <li>Improving our products and services</li>
            <li>Complying with legal and regulatory requirements</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Data Protection
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            We implement appropriate technical and organizational measures to
            protect your personal data against unauthorized or unlawful
            processing and against accidental loss, destruction or damage.
          </p>

          <p className="text-gray-600 dark:text-gray-400">
            For complete information, please contact our data protection
            officer at privacy@ciscochemical.com.
          </p>
        </div>
      </div>
    </div>
  );
}