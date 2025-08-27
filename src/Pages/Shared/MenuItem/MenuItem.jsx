
const MenuItem = ({ item }) => {
    const { name, image, price, recipe } = item;
    return (
        <div className="flex ">
            <img className="w-[100px] rounded-full" src={image} />

            <div className="mx-3">
                <h4 className="text-xl">{name}</h4>
                <p>{recipe}</p>
            </div>
            <p className="text-golden">{price}</p>
        </div>
    );
};

export default MenuItem;