import { useParams, Navigate } from "react-router-dom";
import SubServiceTemplate from "@/components/templates/SubServiceTemplate";
import { SEO_SUB_SERVICES } from "@/data/services";

export default function SeoPlatformPage() {
  const { platform } = useParams<{ platform: string }>();
  const config = platform ? SEO_SUB_SERVICES[platform] : undefined;

  if (!config) {
    return <Navigate to="/seo-digital-marketing" replace />;
  }

  return <SubServiceTemplate config={config} />;
}
