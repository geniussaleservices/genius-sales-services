import Image from "next/image";

export function Logo({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <Image src="/logo-shield.png" alt="" width={512} height={512} className={className} />
  );
}
