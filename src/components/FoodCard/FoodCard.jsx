
const FoodCard = ({ item }) => {
    const { name, image, recipe, price } = item
    return (
        <div className="card bg-base-100 w-96 shadow-sm">
            <figure>
                <img
                    className="md:min-h-[250px]"
                    src={image} />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>{recipe}</p>
                <div className="card-actions justify-end">
                    <button className="btn btn-primary">Buy Now {price}</button>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;