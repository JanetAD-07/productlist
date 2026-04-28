import {ProductCard} from "./product-card"
import data from '../../data.json'

export const CardsContainer = () => {
    return (
        <div className="grid gap-6 mb-6">
            
            {
                data.map(item => <ProductCard key={item.name} {...item} />)
            }
        </div>
    )
}