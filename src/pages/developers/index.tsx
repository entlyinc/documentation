import { Home } from "@/components/docs/home";

export default function Page() {
  return <Home area="developers" />;
}

export const getConfig = () => ({ render: "static" }) as const;
