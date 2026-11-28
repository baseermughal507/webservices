import { useParams, Navigate } from "react-router-dom";
import SubServiceTemplate from "@/components/templates/SubServiceTemplate";
import { SOCIAL_SUB_SERVICES } from "@/data/services";

export default function SocialMediaPlatformPage() {
  const { platform } = useParams<{ platform: string }>();
  const config = platform ? SOCIAL_SUB_SERVICES[platform] : undefined;

  if (!config) {
    return <Navigate to="/social-media-management" replace />;
  }

  return <SubServiceTemplate config={config} />;
}
