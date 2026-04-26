"use client";

import { useRouter } from "next/navigation";
import AuthCard from "@/components/auth/AuthCard";
import EmailPasswordForm from "@/components/auth/EmailPasswordForm";
import OAuthButtons from "@/components/auth/OAuthButtons";
import { singUpWithEmailAndPassword } from "@/app/_actions/auth";
import useServerAction from "@/hooks/useServerAction";
import { useEffect } from "react";
import { toast } from "sonner";

export default function SignUpPage() {
  const router = useRouter();
  const [state, signUpAction, isPending] = useServerAction(singUpWithEmailAndPassword);
  useEffect(() => {
    if (!state) return;
    if (state.status) {
      toast.success("Signed in successfully");
      router.replace("/");
    } else {
      toast.error(state.message ?? "Something went wrong");
    }
  }, [state, router]);

  return (
    <AuthCard
      title="Create account"
      subtitle="Sign up to start using the tools."
      footer={{ text: "Already have an account?", href: "/sign-in", linkLabel: "Sign in" }}
    >
      <EmailPasswordForm submitLabel="Create account" onSubmit={signUpAction} isSubmiting={isPending} />
      <OAuthButtons />
    </AuthCard>
  );
}
