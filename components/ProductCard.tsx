
type ProductCardProps = {
  name: string;
  price: number;
  image: string;
};

export default function ProductCard({
  name,
  price,
  image,
}: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <img
        src={image}
        alt={name}
        className="w-full h-56 object-cover rounded-lg"
      />

      <h2 className="text-xl font-bold text-gray-800 mt-4">
        {name}
      </h2>

      <p className="text-pink-600 font-semibold mt-2">
        ${price}
      </p>

      <button className="bg-pink-600 text-white px-5 py-2 rounded-lg mt-4">
        View Product
      </button>
    </div>
  );
}
