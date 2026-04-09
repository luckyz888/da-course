import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Home from '../pages/Home';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Courses from '../pages/Courses';
import CourseDetail from '../pages/CourseDetail';
import Exercises from '../pages/Exercises';
import ExerciseDetail from '../pages/ExerciseDetail';
import Assessments from '../pages/assessments/Assessments';
import AssessmentDetail from '../pages/assessments/AssessmentDetail';
import AssessmentResults from '../pages/assessments/AssessmentResults';
import Achievements from '../pages/Achievements';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout><Home /></Layout>,
  },
  {
    path: '/about',
    element: <Layout><About /></Layout>,
  },
  {
    path: '/contact',
    element: <Layout><Contact /></Layout>,
  },
  {
    path: '/courses',
    element: <Layout><Courses /></Layout>,
  },
  {
    path: '/courses/:id',
    element: <Layout><CourseDetail /></Layout>,
  },
  {
    path: '/exercises',
    element: <Layout><Exercises /></Layout>,
  },
  {
    path: '/exercises/:id',
    element: <Layout><ExerciseDetail /></Layout>,
  },
  {
    path: '/assessments',
    element: <Layout><Assessments /></Layout>,
  },
  {
    path: '/assessments/:id',
    element: <Layout><AssessmentDetail /></Layout>,
  },
  {
    path: '/assessment-results',
    element: <Layout><AssessmentResults /></Layout>,
  },
  {
    path: '/achievements',
    element: <Layout><Achievements /></Layout>,
  },
]);

export default router;