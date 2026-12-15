"use client";

export function ConfirmSubmit({
  action,
  hiddenFields,
  label,
  confirmText,
  className,
}: {
  action: (formData: FormData) => Promise<void>;
  hiddenFields: Record<string, string | number>;
  label: string;
  confirmText: string;
  className?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(confirmText)) event.preventDefault();
      }}
    >
      {Object.entries(hiddenFields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={String(value)} />
      ))}
      <button type="submit" className={className ?? "text-[11px] font-semibold text-rose-300 hover:text-rose-200"}>
        {label}
      </button>
    </form>
  );
}
