import Image from "next/image";

export default function ProductCard({
  image,
  title,
  description,
  buttonText = "View More",
}) {
  return (
    <article className="mx-auto w-full max-w-sm overflow-hidden rounded-lg bg-white shadow-md transition-shadow duration-300 hover:shadow-lg">
      {/* Image */}
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 400px"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h2 className="mb-2 text-center text-xl font-bold">{title}</h2>
        <p className="text-center text-sm text-gray-600">{description}</p>
      </div>

      {/* Button */}
      <div className="px-4 pb-4">
        <button
          type="button"
          className="w-full rounded-md bg-red-500 py-2 text-white transition hover:bg-red-600"
        >
          {buttonText}
        </button>
      </div>
    </article>
  );
}
