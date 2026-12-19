import { AuthShell } from "@/components/sites/transformeros/AuthShell";
import { RegisterForm } from "@/components/sites/transformeros/AuthForms";

export default function RegisterPage() {
  return (
    <AuthShell sheet={2}>
      <RegisterForm />
    </AuthShell>
  );
}
