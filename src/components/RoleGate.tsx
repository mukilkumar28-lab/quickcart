import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type RoleGateProps = {
  allowed: string[];
  children: React.ReactNode;
};

export default async function RoleGate({ allowed, children }: RoleGateProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || !allowed.includes(profile.role)) {
    redirect("/");
  }

  return <>{children}</>;
}
