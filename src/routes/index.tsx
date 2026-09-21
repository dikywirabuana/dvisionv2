import { createFileRoute } from "@tanstack/react-router";
import { VisionApp } from "@/components/vision-app";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <VisionApp />;
}
