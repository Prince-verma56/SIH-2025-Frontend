import React from 'react';
import Navbar from './components/Header';
import AuthContainer from './components/SignIn';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import StepperForm from './components/forms/StepperFOrm';
import StepperFormWithOptions from './components/forms/StepperFOrm';
import Dashboard from './components/dashboard/Dashboard';
import ThemeToggleButton from './components/ui/theme-toggle-button';
import MoodTracker from './components/moodtracker/MoodTracker';
import BlogPage from './components/blogs/BlogPage';
import AiRender from './components/AIInput/AiRender';
import AiInput from './components/AIInput/AiInput';
import DoctorSection from './components/DoctorSection/DoctorSection';
import MusicTherapyPage from './components/MusicTherapyPage.jsx/MusdicTherapyPage';
// import AiInput from './components/AIInput/AiInput';

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: (
        <>
          <h1>Hello</h1>
          <ThemeToggleButton/>
        </>
      ),
    },
    {
      path: '/login',
      element: (
        <>
          <AuthContainer />
        </>
      ),
    },
    {
      path: '/stepper',
      element: (
        <>
          <StepperFormWithOptions/>
        </>
      ),
    },
    {
      path: '/dashboard',
      element: (
        <>
          <Dashboard/>
        </>
      ),
    },
    {
      path: '/moodtracker',
      element: (
        <>
          <MoodTracker/>
        </>
      ),
    },
    {
      path: '/blogs',
      element: (
        <>
          <BlogPage/>
        </>
      ),
    },
    {
      path: '/chat',
      element: (
        <>
          <AiRender/>
        </>
      ),
    },
    {
      path: '/doctor-section',
      element: (
        <>
          <DoctorSection/>
        </>
      ),
    },
    {
      path: '/music',
      element: (
        <>
          <MusicTherapyPage/>
        </>
      ),
    },

  ]);

  return <RouterProvider router={router} />;
}

export default App;
