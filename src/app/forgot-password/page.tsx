import { AuthShell } from "@/components/sites/transformeros/AuthShell";
import { ResetForm } from "@/components/sites/transformeros/AuthForms";

export default function ForgotPasswordPage() {
  return (
    <AuthShell sheet={1}>
      <ResetForm />
    </AuthShell>
  );
}
