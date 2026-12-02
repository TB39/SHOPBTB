// Thứ tự sắp xếp
export type SortOrder = "asc" | "desc";

// Điều kiện lọc xe
export type CarFilter = {
  keyword?: string;
  brand?: string;
  category?: string;
  sort?: SortOrder;
};

// Kiểu dữ liệu xe cần có để lọc
type FilterableCar = {
  name: string;
  brand: string;
  category: string;
};

// Lấy danh sách danh mục không trùng nhau
export function getCarCategories<T extends FilterableCar>(
  cars: T[]
): string[] {
  return [...new Set(cars.map((car) => car.category))];
}

// Lọc danh sách xe
export function filterCars<T extends FilterableCar>(
  cars: T[],
  filter: CarFilter = {}
): T[] {
  const {
    keyword = "",
    brand,
    category,
    sort,
  } = filter;

  const kw = keyword.trim().toLocaleLowerCase("vi");

  const result = cars.filter((car) => {
    const searchable =
      `${car.brand} ${car.name} ${car.category}`.toLocaleLowerCase("vi");

    const matchKeyword = searchable.includes(kw);
    const matchBrand = !brand || car.brand === brand;
    const matchCategory = !category || car.category === category;

    return matchKeyword && matchBrand && matchCategory;
  });

  if (sort === "asc") {
    return [...result].sort((a, b) =>
      a.name.localeCompare(b.name, "vi")
    );
  }

  if (sort === "desc") {
    return [...result].sort((a, b) =>
      b.name.localeCompare(a.name, "vi")
    );
  }

  return result;
}
// Đếm số lượng xe theo từng danh mục
export function groupCarsByCategory<T extends FilterableCar>(
  cars: T[]
): Record<string, number> {
  return cars.reduce<Record<string, number>>((groups, car) => {
    groups[car.category] = (groups[car.category] ?? 0) + 1;
    return groups;
  }, {});
}