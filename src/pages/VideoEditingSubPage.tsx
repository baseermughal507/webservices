import { useParams, Navigate } from "react-router-dom";
import SubServiceTemplate from "@/components/templates/SubServiceTemplate";
import { VIDEO_SUB_SERVICES } from "@/data/services";

export default function VideoEditingSubPage() {
  const { type } = useParams<{ type: string }>();
  const config = type ? VIDEO_SUB_SERVICES[type] : undefined;

  if (!config) {
    return <Navigate to="/video-editing" replace />;
  }

  return <SubServiceTemplate config={config} />;
}
