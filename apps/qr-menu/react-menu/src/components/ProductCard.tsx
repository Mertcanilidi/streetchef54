import LazyImage from './LazyImage';

interface ProductCardProps {
    name: string;
    price: number;
    image?: string;
    onClick: () => void;
}

function ProductCard({ name, price, image, onClick }: ProductCardProps) {
    return (
        <div className="product-card" onClick={onClick}>
            <div className="card-image">
                {image ? (
                    <LazyImage src={image} alt={name} className="product-image" />
                ) : (
                    <div className="no-image">
                        <span>Resim Yok</span>
                    </div>
                )}
            </div>
            <div className="card-content">
                <h3>{name}</h3>
                <p className="price">{price} ₺</p>
            </div>
        </div>
    )
}

export default ProductCard
