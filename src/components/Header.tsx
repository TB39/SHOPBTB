
import { NavLink, Link } from "react-router-dom";

type HeaderProps = {
  search: string;
  onSearchChange: (value: string) => void;
  onContactClick: () => void;
  cartCount?: number;
  onCartClick?: () => void;
};

export default function Header({
  search,
  onSearchChange,
  onContactClick,
  cartCount = 0,
  onCartClick = () => {},
}: HeaderProps) {
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>
            BTB SHOWROOM <i /> KHÔNG GIAN THAM KHẢO CÁC DÒNG XE
          </span>
          <span>SEDAN · SUV · MPV 7 CHỖ · BÁN TẢI</span>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <Link
            className="brand"
            to="/"
            aria-label="BTB SHOWROOM trang chủ"
          >
            <span className="brand-mark">BTB</span>
            <span className="brand-text">
              BTB <strong>SHOWROOM</strong>
              <small>AUTOMOTIVE COLLECTION</small>
            </span>
          </Link>

          <nav className="nav" aria-label="Điều hướng chính">
            <NavLink to="/" end>Trang chủ</NavLink>
            <NavLink to="/cars">Mẫu xe</NavLink>
            <NavLink to="/about">Giới thiệu</NavLink>
            <NavLink to="/contact">Liên hệ</NavLink>
          </nav>

          <div className="header-actions">
            <label className="search-box">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                value={search}
                onChange={(event) =>
                  onSearchChange(event.target.value)
                }
                placeholder="Tìm hãng hoặc tên xe..."
                aria-label="Tìm hãng hoặc tên xe"
              />
            </label>

            <button
              className="cart-link"
              type="button"
              onClick={onCartClick}
            >
              Giỏ hàng ({cartCount})
            </button>

            <button
              className="contact-button"
              onClick={onContactClick}
            >
              Liên hệ <span>↗</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
