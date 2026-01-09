import { createBrowserRouter } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { SignupStartPage } from './pages/SignupStartPage';
import { SignupPage } from './pages/SignupPage';
import { SignupSuccessPage } from './pages/SignupSuccessPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { Step1 } from './pages/signup/Step1';
import { Step2 } from './pages/signup/Step2';
import { Step3 } from './pages/signup/Step3';
import { Step4 } from './pages/signup/Step4';
import { Step5 } from './pages/signup/Step5';
import { Step6 } from './pages/signup/Step6';
import { Step7 } from './pages/signup/Step7';
import { Step8 } from './pages/signup/Step8';
import { SignupCompletePage } from './pages/signup/SignupCompletePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/signup/start',
    element: <SignupStartPage />,
  },
  {
    path: '/signup/1',
    element: <Step1 />,
  },
  {
    path: '/signup/2',
    element: <Step2 />,
  },
  {
    path: '/signup/3',
    element: <Step3 />,
  },
  {
    path: '/signup/4',
    element: <Step4 />,
  },
  {
    path: '/signup/5',
    element: <Step5 />,
  },
  {
    path: '/signup/6',
    element: <Step6 />,
  },
  {
    path: '/signup/7',
    element: <Step7 />,
  },
  {
    path: '/signup/8',
    element: <Step8 />,
  },
  {
    path: '/signup',
    element: <SignupPage />,
  },
  {
    path: '/signup/success',
    element: <SignupSuccessPage />,
  },
  {
    path: '/signup/complete',
    element: <SignupCompletePage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);

