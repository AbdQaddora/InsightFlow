export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 dark:bg-zinc-900">
      {children}
    </div>
  );
}
