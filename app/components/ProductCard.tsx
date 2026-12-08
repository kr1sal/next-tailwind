import Image from "next/image";

interface ProductCardProps {
  id: number;
  image: string;
  title: string;
  description: string;
  price: number;
}

export default function ProductCard({
  image,
  title,
  description,
  price,
}: ProductCardProps) {
  return (
    <article className="flex w-full flex-col rounded-3xl bg-white p-5 shadow-sm">
      <div className="flex aspect-square items-center justify-center rounded-2xl bg-slate-100 p-5">
        <Image
          src={image}
          alt={title}
          width={300}
          height={300}
          className="h-full w-full object-contain"
        />
      </div>

      <h2 className="mt-5 text-[22px] font-bold lowercase text-[#17233c]">
        {title}
      </h2>

      <p className="mt-2 text-[15px] leading-relaxed text-gray-500">
        {description}
      </p>

      <p className="text-[15px] leading-relaxed text-gray-500">
        {price.toLocaleString("ru-RU")} ₽
      </p>

      <button
        type="button"
        className="mt-4 self-start rounded-full bg-blue-950 px-6 py-3 text-[15px] text-white transition-colors duration-200 hover:bg-blue-800"
      >
        в корзину
      </button>
    </article>
  );
}
