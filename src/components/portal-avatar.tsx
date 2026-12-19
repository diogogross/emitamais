import { useState } from "react";

// Foto de perfil redonda (estilo Instagram): logo do autor ou inicial do nome.
export function PortalAvatar({
  name,
  logoUrl,
  className = "h-10 w-10 text-sm",
}: {
  name: string;
  logoUrl?: string | null;
  className?: string;
}) {
  const [broken, setBroken] = useState(false);
  const initial = (name || "?").trim().charAt(0).toUpperCase() || "?";
  if (logoUrl && !broken) {
    return (
      <img
        src={logoUrl}
        alt={`Logo de ${name}`}
        loading="lazy"
        onError={() => setBroken(true)}
        className={`shrink-0 rounded-full object-cover ring-2 ring-emerald-500/60 ${className}`}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-[#071b3a] font-black text-emerald-400 ring-2 ring-emerald-500/60 ${className}`}
    >
      {initial}
    </span>
  );
}
