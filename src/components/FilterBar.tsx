
import type { SortOrder } from "../utils/car";

type FilterBarProps = {
  categories: string[];
  brands: string[];
  activeCategory: string;
  activeBrand: string;
  sort: SortOrder | "";
  onCategoryChange: (value: string) => void;
  onBrandChange: (value: string) => void;
  onSortChange: (value: SortOrder | "") => void;
};

export default function FilterBar({
  categories,
  brands,
  activeCategory,
  activeBrand,
  sort,
  onCategoryChange,
  onBrandChange,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="filter-area">
      {/* Lọc kiểu xe */}
      <div
        className="category-filters"
        aria-label="Lọc theo kiểu xe"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-pill ${
              activeCategory === category ? "selected" : ""
            }`}
            onClick={() => onCategoryChange(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Chọn thương hiệu */}
      <label className="brand-select-wrap">
        <span>Thương hiệu</span>

        <select
          value={activeBrand}
          onChange={(event) =>
            onBrandChange(event.target.value)
          }
        >
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </label>

      {/* Sắp xếp giá */}
      <label className="brand-select-wrap">
        <span>Sắp xếp giá</span>

        <select
          value={sort}
          onChange={(event) =>
            onSortChange(event.target.value as SortOrder | "")
          }
        >
          <option value="">Mặc định</option>
          <option value="asc">Giá thấp đến cao</option>
          <option value="desc">Giá cao đến thấp</option>
        </select>
      </label>
    </div>
  );
}
