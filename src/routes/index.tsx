import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Home from '../pages/Home';
import Courses from '../pages/Courses';
import CourseDetail from '../pages/CourseDetail';
import Exercises from '../pages/Exercises';
import ExerciseDetail from '../pages/ExerciseDetail';
import Assessments from '../pages/assessments/Assessments';
import AssessmentDetail from '../pages/assessments/AssessmentDetail';
import Achievements from '../pages/Achievements';
import DataAnalysisTech from '../pages/DataAnalysisTech';
import TrainingCamp from '../pages/TrainingCamp';
import ProjectDetail from '../pages/ProjectDetail';
import CognitiveDetail from '../pages/CognitiveDetail';
import Login from '../pages/Login';
import Register from '../pages/Register';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout><Home /></Layout>,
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
    path: '/achievements',
    element: <Layout><Achievements /></Layout>,
  },
  {
    path: '/data-analysis-tech',
    element: <Layout><DataAnalysisTech /></Layout>,
  },
  {
    path: '/training',
    element: <Layout><TrainingCamp /></Layout>,
  },
  {
    path: '/training/project/:projectId',
    element: <ProjectDetail />,
  },
  {
    path: '/training/cognitive/:modelId',
    element: <CognitiveDetail />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
]);

export default router;