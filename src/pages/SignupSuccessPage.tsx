import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';

export function SignupSuccessPage() {
  return (
    <Layout>
      <div className="max-w-2xl mx-auto text-center py-12">
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
          <div className="mb-4">
            <svg
              className="mx-auto h-12 w-12 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Sign Up Successful!
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Thank you for signing up. Your account has been created successfully.
          </p>
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </Layout>
  );
}

