"use client";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="prose dark:prose-invert max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Terms of Service
          </h1>

          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Last updated: December 2026
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Overview
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            These terms govern your use of the Cisco Chemical Inc. website
            and services. By accessing or using the platform, you accept
            these terms without qualification or modification.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            User Conduct
          </h2>
          <ul className="list-disc pl-5 text-gray-600 dark:text-gray-400 mb-4">
            <li>Use the website only for lawful purposes</li>
            <li>Do not transmit viruses or code of a destructive nature</li>
            <li>Respect all intellectual property rights</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Limitation of Liability
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            The information provided on this website is provided without any
            warranties, either express or implied. Cisco Chemical Inc. shall
            not be liable for any direct, indirect, incidental, special,
            exemplary, or consequential damages.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Governing Law
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            These terms shall be governed by and construed in accordance with
            the laws of the jurisdiction in which Cisco Chemical Inc. operates,
            without regard to its conflict of law provisions.
          </p>

          <p className="text-gray-600 dark:text-gray-400 mt-8">
            For complete information, contact legal@ciscochemical.com.
          </p>
        </div>
      </div>
    </div>
  );
}