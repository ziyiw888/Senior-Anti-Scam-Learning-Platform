import { createBrowserRouter } from "react-router";
import { createElement } from "react";
import HomePage from "./pages/HomePage";
import ScenarioSelectionPage from "./pages/ScenarioSelectionPage";
import SimulationPage from "./pages/SimulationPage";
import FeedbackPage from "./pages/FeedbackPage";
import LearningPage from "./pages/LearningPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: createElement(HomePage),
  },
  {
    path: "/scenarios",
    element: createElement(ScenarioSelectionPage),
  },
  {
    path: "/simulation/:scenarioId",
    element: createElement(SimulationPage),
  },
  {
    path: "/feedback/:scenarioId/:correct",
    element: createElement(FeedbackPage),
  },
  {
    path: "/learning/:scenarioId",
    element: createElement(LearningPage),
  },
]);