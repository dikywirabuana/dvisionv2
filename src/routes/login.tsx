import { createFileRoute } from "@tanstack/react-router";
import { LoginScreen } from "@/components/access-gate";

export const Route = createFileRoute("/login")({ component: LoginScreen });
