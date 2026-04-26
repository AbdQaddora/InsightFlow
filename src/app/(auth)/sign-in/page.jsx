"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import AuthCard from "@/components/auth/AuthCard";
import EmailPasswordForm from "@/components/auth/EmailPasswordForm";
import OAuthButtons from "@/components/auth/OAuthButtons";
import useServerAction from "@/hooks/useServerAction";
import { loginWithEmailAndPassword } from "@/app/_actions/auth";

export default function SignInPage() {
  const router = useRouter();
  const [state, signInAction, isPending] = useServerAction(loginWithEmailAndPassword);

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
      title="Sign in"
      subtitle="Welcome back. Enter your details to continue."
      footer={{ text: "Don't have an account?", href: "/sign-up", linkLabel: "Sign up" }}
    >
      <EmailPasswordForm submitLabel="Sign in" onSubmit={signInAction} isSubmiting={isPending} />
      <OAuthButtons />
    </AuthCard>
  );
}
