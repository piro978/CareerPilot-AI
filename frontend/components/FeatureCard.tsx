
import Link from "next/link";
import Image from "next/image";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  image?: string;
  href?: string;
  action?: string;
}

export default function FeatureCard({
  title,
  description,
  icon,
  image,
  href,
  action = "Learn More",
}: FeatureCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      {image ? (
        <Image
          src={image}
          alt={title}
          width={320}
          height={180}
          className="mb-6 rounded-lg"
        />
      ) : (
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-blue-100 text-3xl">
          {icon}
        </div>
      )}

      <h3 className="text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-4 flex-1 leading-relaxed text-slate-600">
        {description}
      </p>

      {href && (
        <Link
          href={href}
          className="mt-6 font-semibold text-blue-600"
        >
          {action} →
        </Link>
      )}

    </article>
  );
}
