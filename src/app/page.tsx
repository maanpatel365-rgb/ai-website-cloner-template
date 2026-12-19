import { AuthShell } from "@/components/sites/transformeros/AuthShell";
import { LoginForm } from "@/components/sites/transformeros/AuthForms";

// The source redirects signed-out visitors from "/" to "/login"; both render the sign-in screen here.
export default function Home() {
  return (
    <AuthShell sheet={1}>
      <LoginForm />
    </AuthShell>
  );
}
