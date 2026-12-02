
import type { Car } from "../types";
import { formatPrice } from "../utils/format";
import { carPrices } from "../data/carPrices";

type CarCardProps = {
  car: Car;
  onContact: (carName: string) => void;
  onAdd?: (car: Car) => void;
};

export default function CarCard({
  car,
  onContact,
  onAdd,
}: CarCardProps) {
  const priceInfo = carPrices[car.id];

  const price =
    priceInfo?.newPriceMin !== undefined
      ? {
          label: "GIÁ XE MỚI THAM KHẢO",
          value: priceInfo.newPriceMin,
          sourceUrl: priceInfo.newSourceUrl,
          sourceLabel: priceInfo.newSourceLabel,
        }
      : priceInfo?.usedAverage !== undefined
        ? {
            label: "GIÁ XE CŨ THAM KHẢO",
            value: priceInfo.usedAverage,
            sourceUrl: priceInfo.usedSourceUrl,
            sourceLabel: priceInfo.usedSourceLabel,
          }
        : null;

  return (
    <article className="car-card">
      <div className="car-image">
        <img
          src={car.image}
          alt={`${car.brand} ${car.name}`}
          loading="lazy"
        />
        <span className="car-type">{car.category}</span>
      </div>

      <div className="car-details">
        <span className="car-brand">{car.brand}</span>
        <h3>{car.name}</h3>
        <p>{car.description}</p>

        <div className="car-price-single">
          <span className="car-price-single-label">
            {price?.label ?? "GIÁ THAM KHẢO"}
          </span>

          <strong className="car-price-single-value">
            {price
              ? `Từ ${formatPrice(price.value)}`
              : "Liên hệ báo giá"}
          </strong>

          {price?.sourceUrl && (
            <a
              className="car-price-single-source"
              href={price.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              {price.sourceLabel ?? "Nguồn giá tham khảo"} ↗
            </a>
          )}
        </div>

        <div className="car-card-bottom car-card-actions">
          {onAdd && (
            <button
              className="card-add-button"
              onClick={() => onAdd(car)}
            >
              + Thêm vào giỏ
            </button>
          )}

          <button
            className="card-button"
            onClick={() => onContact(`${car.brand} ${car.name}`)}
          >
            Tư vấn xe ↗
          </button>
        </div>

        <a
          className="source-link"
          href={car.sourceUrl}
          target="_blank"
          rel="noreferrer"
        >
          Tham khảo mẫu xe / nguồn ảnh ↗
        </a>
      </div>
    </article>
  );
}
