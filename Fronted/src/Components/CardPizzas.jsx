const CardPizzas = ({ pizza, AddToCar }) => {
  const { name, price, ingredients, img, desc } = pizza;
  return (
    <>
      <div className="card bg-white w-70 shadow-sm text-black my-6">
        <figure className="px-2 pt-2">
          <img src={img} className="rounded-xl" />
        </figure>
        <div className="card-body ">
          <h2 className="card-title text-xl font-bold">{name.toUpperCase()}</h2>
          <p className="text-pretty h-15 overflow-auto">{desc}</p>
          <h4 className="font-bold mt-2">🍕Ingredientes:</h4>
          <ul className="text-xs text-center flex flex-wrap gap-1 justify-center">
            {ingredients.map((ingrediente) => (
              <li>{ingrediente}</li>
              //  prefiero el .join(",")
            ))}
          </ul>
          <p className="text-md text-center">Precio: ${price}</p>
          <div className="card-actions flex justify-center">
            <button className="btn btn-dash text-xs">👀 Ver Mas</button>
            <button
              className="btn btn-dash text-xs"
              onClick={() => AddToCar(pizza)}
            >
              🛒 Añadir
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CardPizzas;
