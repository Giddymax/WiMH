import Image from "next/image";
import Link from "next/link";

export function Brand({ name = "Who Is My Helper" }: { name?: string }) {
  return (
    <Link className="brand" href="/">
      <Image
        className="brand-logo"
        src="/logo-header.png"
        alt="Who Is My Helper logo"
        width={108}
        height={108}
        priority
      />
      <span>{name}</span>
    </Link>
  );
}
