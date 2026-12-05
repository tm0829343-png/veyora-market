
const categories = [
  "Paintings",
  "Clothes",
  "Shoes",
  "Buildings",
  "Stadiums",
  "Digital Products",
  "Electronics",
  "Home & Living",
];

export default function Products() {
  return (
    <main>
      <h1>Explore Veyora Market</h1>

      <p>Discover products from sellers around the world.</p>

      <h2>Shop by Category</h2>

      <ul>
        {categories.map((category) => (
          <li key={category}>{category}</li>
        ))}
      </ul>
    </main>
  );
}
