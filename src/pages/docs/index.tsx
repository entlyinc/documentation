import { Home } from "@/components/docs/home";

export default function Page() {
  return <Home area="docs" />;
}

export const getConfig = () => ({ render: "static" }) as const;
