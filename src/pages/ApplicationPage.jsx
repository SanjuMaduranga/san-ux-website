
import { useParams, Navigate } from "react-router-dom";

import applications from "../data/applications";
import ApplicationDetails from "../components/applications/ApplicationDetails";

export default function ApplicationPage() {
  const { slug } = useParams();

  const application = applications.find(
    (item) => item.slug === slug
  );

  // Redirect if the application does not exist
  if (!application) {
    return <Navigate to="/applications" replace />;
  }

  return <ApplicationDetails application={application} />;
}