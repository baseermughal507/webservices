import { useParams, Navigate } from "react-router-dom";
import SubServiceTemplate from "@/components/templates/SubServiceTemplate";
import { WEB_SUB_SERVICES } from "@/data/services";

export default function WebDevelopmentSubPage() {
  const { slug } = useParams<{ slug: string }>();
  const config = slug ? WEB_SUB_SERVICES[slug] : undefined;

  if (!config) {
    return <Navigate to="/web-development" replace />;
  }

  return <SubServiceTemplate config={config} />;
}
