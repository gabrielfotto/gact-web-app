import { BRAND_NAME, PRODUCT_NAME } from "@/lib/copy"

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative flex min-h-full flex-1 flex-col bg-[radial-gradient(ellipse_at_top,_oklch(0.22_0_0)_0%,_var(--background)_58%)]">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-10">
        <div className="mb-8 text-center">
          <p className="font-heading text-2xl font-semibold tracking-tight">
            {BRAND_NAME}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{PRODUCT_NAME}</p>
        </div>
        {children}
      </div>
    </div>
  )
}
