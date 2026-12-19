import { AuthShell } from "@/components/sites/transformeros/AuthShell";
import { LoginForm } from "@/components/sites/transformeros/AuthForms";

export default function LoginPage() {
  return (
    <AuthShell sheet={1}>
      <LoginForm />
    </AuthShell>
  );
}
