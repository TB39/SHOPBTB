
import { useMemo, useState } from "react";
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import FilterBar from "./components/FilterBar";
import CarGrid from "./components/CarGrid";
import ContactModal from "./components/ContactModal";
import CartPanel from "./components/CartPanel";
import Footer from "./components/Footer";

import { cars } from "./data/cars";
import type { Car } from "./types";

import { filterCars } from "./utils/car";
import type { SortOrder } from "./utils/car";
import { carPrices } from "./data/carPrices";
// Lấy giá tham khảo để sắp xếp xe
function getCarReferencePrice(car: Car): number | undefined {
  const priceInfo = carPrices[car.id];

  return (
    priceInfo?.newPriceMin ??
    priceInfo?.usedAverage ??
    priceInfo?.usedRangeMin
  );
}

import {
  addToCart,
  countItems,
  removeFromCart,
  updateQuantity,
} from "./utils/cart";

import type { CartItem } from "./utils/cart";

import "./App.css";

// ========================================
// TRANG CHỦ
// ========================================

type HomePageProps = {
  onExplore: () => void;
  onContact: (carName: string) => void;
  onAdd: (car: Car) => void;
};

function HomePage({
  onExplore,
  onContact,
  onAdd,
}: HomePageProps) {
  const featuredCars = cars.slice(0, 6);
  const brandNames = [...new Set(cars.map((car) => car.brand))];

  const categories = [
    "Sedan",
    "SUV / Crossover",
    "SUV 7 chỗ",
    "MPV 7 chỗ",
    "Bán tải",
  ];

  return (
    <main>
      <Hero
        onExplore={onExplore}
        onContact={() => onContact("Chưa chọn mẫu xe")}
      />

      <section className="stats-strip">
        <div className="container stats-inner">
          <div>
            <strong>{cars.length}</strong>
            <span>MẪU XE THAM KHẢO</span>
          </div>

          <div>
            <strong>{brandNames.length}</strong>
            <span>THƯƠNG HIỆU</span>
          </div>

          <div>
            <strong>{categories.length.toString().padStart(2, "0")}</strong>
            <span>NHÓM KIỂU DÁNG</span>
          </div>

          <p>
            Khám phá các dòng xe phù hợp với nhu cầu cá nhân và gia đình.
          </p>
        </div>
      </section>

      <section className="home-section container">
        <div className="home-section-heading">
          <div>
            <span className="section-kicker">
              BTB AUTO COLLECTION
            </span>

            <h2>
              Khám phá <em>mẫu xe</em>
            </h2>

            <p>
              Một số mẫu xe đang có trong bộ sưu tập BTB SHOWROOM.
            </p>
          </div>

          <Link to="/cars" className="home-view-all">
            Xem tất cả mẫu xe ↗
          </Link>
        </div>

        <CarGrid
          cars={featuredCars}
          onContact={onContact}
          onAdd={onAdd}
        />

        <div className="home-centered-action">
          <button className="btn btn-blue" onClick={onExplore}>
            Khám phá toàn bộ mẫu xe ↗
          </button>
        </div>
      </section>

      <section className="home-brands">
        <div className="container">
          <div className="home-section-heading">
            <div>
              <span className="section-kicker">OUR BRANDS</span>
              <h2>
                Thương hiệu <em>xe</em>
              </h2>
              <p>
                Những thương hiệu đang được giới thiệu trên website.
              </p>
            </div>
          </div>

          <div className="home-brand-grid">
            {brandNames.map((brand) => (
              <button
                key={brand}
                className="home-brand-item"
                onClick={onExplore}
              >
                {brand}
                <span>↗</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section container">
        <div className="home-section-heading">
          <div>
            <span className="section-kicker">FIND YOUR STYLE</span>
            <h2>
              Chọn dòng xe <em>phù hợp</em>
            </h2>
            <p>
              Tìm hiểu các kiểu dáng xe theo nhu cầu sử dụng.
            </p>
          </div>
        </div>

        <div className="home-category-grid">
          {categories.map((category, index) => (
            <button
              key={category}
              className="home-category-card"
              onClick={onExplore}
            >
              <span className="home-category-number">
                0{index + 1}
              </span>

              <strong>{category}</strong>

              <span className="home-category-arrow">↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="home-benefits">
        <div className="container">
          <div className="home-section-heading">
            <div>
              <span className="section-kicker">
                WHY BTB SHOWROOM
              </span>

              <h2>
                Trải nghiệm <em>thuận tiện</em>
              </h2>

              <p>
                Hỗ trợ khách hàng tìm hiểu và lựa chọn mẫu xe.
              </p>
            </div>
          </div>

          <div className="home-benefit-grid">
            <article>
              <span>01</span>
              <h3>Đa dạng lựa chọn</h3>
              <p>
                Tra cứu nhiều mẫu xe đến từ các thương hiệu khác nhau.
              </p>
            </article>

            <article>
              <span>02</span>
              <h3>Thông tin tham khảo</h3>
              <p>
                Tìm hiểu hình ảnh, mô tả và giá tham khảo của các mẫu xe.
              </p>
            </article>

            <article>
              <span>03</span>
              <h3>Hỗ trợ tư vấn</h3>
              <p>
                Gửi yêu cầu tư vấn trực tiếp cho mẫu xe bạn quan tâm.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="contact-band container">
        <div>
          <span>BTB SHOWROOM</span>
          <h2>Bạn đang tìm chiếc xe nào?</h2>
          <p>
            Để lại thông tin để bắt đầu trao đổi về mẫu xe phù hợp.
          </p>
        </div>

        <button
          className="btn btn-blue"
          onClick={() => onContact("Chưa chọn mẫu xe")}
        >
          Nhận tư vấn <span>↗</span>
        </button>
      </section>
    </main>
  );
}

// ========================================
// TRANG DANH SÁCH XE
// ========================================


type CarsPageProps = {
  search: string;
  onContact: (carName: string) => void;
  onAdd: (car: Car) => void;
};

function CarsPage({
  search,
  onContact,
  onAdd,
}: CarsPageProps) {
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [activeBrand, setActiveBrand] = useState("Tất cả thương hiệu");
  const [sort, setSort] = useState<SortOrder | "">("");

  const categories = useMemo(
    () => [
      "Tất cả",
      "Sedan",
      "SUV / Crossover",
      "SUV 7 chỗ",
      "MPV 7 chỗ",
      "Bán tải",
    ],
    []
  );

  const brands = useMemo(
    () => [
      "Tất cả thương hiệu",
      ...new Set(cars.map((car) => car.brand)),
    ],
    []
  );

  // Lọc và sắp xếp xe theo giá tham khảo
  const filteredCars = useMemo(() => {
    const result = filterCars(cars, {
      keyword: search,
      category:
        activeCategory === "Tất cả" ? undefined : activeCategory,
      brand:
        activeBrand === "Tất cả thương hiệu" ? undefined : activeBrand,
    });

    if (!sort) {
      return result;
    }

    return [...result].sort((a, b) => {
      const priceA = getCarReferencePrice(a);
      const priceB = getCarReferencePrice(b);

      // Xe chưa có giá luôn nằm cuối danh sách
      if (priceA === undefined && priceB === undefined) {
        return a.name.localeCompare(b.name, "vi");
      }

      if (priceA === undefined) return 1;
      if (priceB === undefined) return -1;

      if (priceA === priceB) {
        return a.name.localeCompare(b.name, "vi");
      }

      return sort === "asc"
        ? priceA - priceB
        : priceB - priceA;
    });
  }, [search, activeCategory, activeBrand, sort]);

  function resetFilters() {
    setActiveCategory("Tất cả");
    setActiveBrand("Tất cả thương hiệu");
    setSort("");
  }

  return (
    <main>
      <section className="inventory container">
        <div className="section-head">
          <div>
            <span className="section-kicker">
              BTB AUTO COLLECTION
            </span>

            <h2>
              Danh sách <em>mẫu xe</em>
            </h2>

            <p>
              Khám phá các dòng xe từ nhiều thương hiệu nổi tiếng.
            </p>
          </div>

          <div className="inventory-total">
            <strong>
              {filteredCars.length.toString().padStart(2, "0")}
            </strong>

            <span>MẪU XE ĐANG HIỂN THỊ</span>
          </div>
        </div>

        <FilterBar
          categories={categories}
          brands={brands}
          activeCategory={activeCategory}
          activeBrand={activeBrand}
          sort={sort}
          onCategoryChange={setActiveCategory}
          onBrandChange={setActiveBrand}
          onSortChange={setSort}
        />

        <div className="result-row">
          <span>
            Đang hiển thị{" "}
            <strong>{filteredCars.length}</strong> / {cars.length} mẫu xe
          </span>

          {(activeCategory !== "Tất cả" ||
            activeBrand !== "Tất cả thương hiệu" ||
            sort !== "") && (
            <button onClick={resetFilters}>
              Xóa bộ lọc ×
            </button>
          )}
        </div>

        <CarGrid
          cars={filteredCars}
          onContact={onContact}
          onAdd={onAdd}
        />

        <p className="image-disclaimer">
          <strong>Lưu ý:</strong> Giá dùng để sắp xếp là giá tham khảo
          từ dữ liệu hiện có. Mẫu xe chưa có giá sẽ hiển thị cuối danh sách.
          Giá cần được showroom xác nhận trước khi giao dịch.
        </p>
      </section>
    </main>
  );
}

// ========================================
// TRANG CHI TIẾT XE
// ========================================

type CarDetailPageProps = {
  onContact: (carName: string) => void;
  onAdd: (car: Car) => void;
};

function CarDetailPage({
  onContact,
  onAdd,
}: CarDetailPageProps) {
  const { id } = useParams();

  const car = cars.find(
    (item) => String(item.id) === id
  );

  if (!car) {
    return (
      <main className="container simple-page">
        <h2>Không tìm thấy mẫu xe</h2>
        <Link to="/cars">Quay lại danh sách xe</Link>
      </main>
    );
  }

  return (
    <main className="container car-detail-page">
      <div className="section-head">
        <div>
          <span className="section-kicker">{car.brand}</span>
          <h2>
            Chi tiết <em>{car.name}</em>
          </h2>
          <p>{car.category}</p>
        </div>
      </div>

      <div className="car-detail-content">
        <img
          src={car.image}
          alt={`${car.brand} ${car.name}`}
        />

        <div className="car-detail-info">
          <span className="section-kicker">{car.brand}</span>
          <h2>{car.name}</h2>
          <p>{car.description}</p>

          <button
            className="card-add-button"
            onClick={() => onAdd(car)}
          >
            + Thêm vào giỏ quan tâm
          </button>

          <button
            className="btn btn-blue"
            onClick={() => onContact(`${car.brand} ${car.name}`)}
          >
            Tư vấn mẫu xe này ↗
          </button>

          <p>
            <a
              href={car.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              Xem nguồn tham khảo ↗
            </a>
          </p>
        </div>
      </div>

      <Link to="/cars">← Quay lại danh sách xe</Link>
    </main>
  );
}

// ========================================
// TRANG GIỚI THIỆU
// ========================================

function AboutPage() {
  return (
    <main className="container simple-page">
      <span className="section-kicker">ABOUT BTB SHOWROOM</span>

      <h1>
        Giới thiệu <em>BTB SHOWROOM</em>
      </h1>

      <p>
        BTB SHOWROOM là website giới thiệu và tham khảo các dòng xe
        ô tô từ nhiều thương hiệu trên thị trường.
      </p>

      <p>
        Website cung cấp danh mục xe, hình ảnh tham khảo, thông tin
        các dòng xe và giá tham khảo để khách hàng thuận tiện tìm hiểu.
      </p>

      <p>
        Khách hàng có thể tìm kiếm, lọc theo thương hiệu, kiểu dáng
        và gửi yêu cầu tư vấn về mẫu xe quan tâm.
      </p>

      <Link className="btn btn-blue" to="/cars">
        Khám phá các mẫu xe ↗
      </Link>
    </main>
  );
}

// ========================================
// TRANG LIÊN HỆ
// ========================================

type ContactPageProps = {
  onOpenContact: () => void;
};

function ContactPage({ onOpenContact }: ContactPageProps) {
  return (
    <main className="container simple-page">
      <span className="section-kicker">
        CONTACT BTB SHOWROOM
      </span>

      <h1>
        Liên hệ <em>tư vấn</em>
      </h1>

      <p>
        Bạn đang quan tâm đến mẫu xe nào? Hãy gửi yêu cầu để bắt đầu
        trao đổi với BTB SHOWROOM.
      </p>

      <button
        className="btn btn-blue"
        onClick={onOpenContact}
      >
        Mở biểu mẫu tư vấn ↗
      </button>
    </main>
  );
}

// ========================================
// TRANG KHÔNG TÌM THẤY
// ========================================

function NotFoundPage() {
  return (
    <main className="container simple-page">
      <h1>404 – Không tìm thấy trang</h1>
      <p>Đường dẫn bạn truy cập không tồn tại.</p>

      <Link className="btn btn-blue" to="/">
        Quay về trang chủ
      </Link>
    </main>
  );
}

// ========================================
// APP CHÍNH - QUẢN LÝ STATE
// ========================================

function App() {
  const navigate = useNavigate();

  // State giỏ hàng
  const [cart, setCart] = useState<CartItem<Car>[]>([]);
  const [showCart, setShowCart] = useState(false);

  // State tìm kiếm và liên hệ
  const [search, setSearch] = useState("");
  const [selectedCar, setSelectedCar] = useState("Chưa chọn mẫu xe");
  const [modalOpen, setModalOpen] = useState(false);

  // Thêm xe vào giỏ
  function handleAdd(car: Car) {
    setCart((prev) => addToCart(prev, car));
    setShowCart(true);
  }

  // Thay đổi số lượng
  function handleChangeQuantity(
    carId: Car["id"],
    quantity: number
  ) {
    setCart((prev) =>
      updateQuantity(prev, carId, quantity)
    );
  }

  // Xóa xe khỏi giỏ
  function handleRemove(carId: Car["id"]) {
    setCart((prev) =>
      removeFromCart(prev, carId)
    );
  }

  // Mở form liên hệ
  function openContact(carName = "Chưa chọn mẫu xe") {
    setSelectedCar(carName);
    setModalOpen(true);
  }

  // Tìm kiếm xe và chuyển đến trang danh sách
  function handleSearchChange(value: string) {
    setSearch(value);
    navigate("/cars");
  }

  return (
    <>
      <Header
        search={search}
        onSearchChange={handleSearchChange}
        onContactClick={() => navigate("/contact")}
        cartCount={countItems(cart)}
        onCartClick={() => setShowCart((prev) => !prev)}
      />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onExplore={() => navigate("/cars")}
              onContact={openContact}
              onAdd={handleAdd}
            />
          }
        />

        <Route
          path="/cars"
          element={
            <CarsPage
              search={search}
              onContact={openContact}
              onAdd={handleAdd}
            />
          }
        />

        <Route
          path="/cars/:id"
          element={
            <CarDetailPage
              onContact={openContact}
              onAdd={handleAdd}
            />
          }
        />

        <Route
          path="/about"
          element={<AboutPage />}
        />

        <Route
          path="/contact"
          element={
            <ContactPage
              onOpenContact={() => openContact()}
            />
          }
        />

        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Routes>

      <Footer />

      {showCart && (
        <CartPanel
          items={cart}
          onChangeQuantity={handleChangeQuantity}
          onRemove={handleRemove}
          onClose={() => setShowCart(false)}
        />
      )}

      <ContactModal
        open={modalOpen}
        carName={selectedCar}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}

export default App;
