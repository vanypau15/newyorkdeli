import MenuList from "../helpers/MenuList";
import { CategoryImages } from "../helpers/CategoryImages";
import "../styles/Menu.css";

function Menu() {
  const categories = [...new Set(MenuList.map((item) => item.category))];

  return (
    <div className="menu">
      <h1>Our Menu</h1>

      {categories.map((category) => (
        <div className="menuCategory" key={category}>
          <img
            src={CategoryImages[category]}
            alt={category}
            className="categoryImage"
          />

          <h2>{category}</h2>

          <div className="menuItems">
            {MenuList.filter(
              (item) => item.category === category
            ).map((item) => (
              <div className="menuItem" key={item.id}>
                <span className="menuItemName">{item.name}</span>

                <span className="menuItemPrice">
                  {item.price !== undefined &&
                    `$${item.price.toFixed(2)}`}

                  {item.priceXL !== undefined &&
                    `XL $${item.priceXL.toFixed(2)}`}

                  {item.price8 !== undefined &&
                    item.price12 !== undefined &&
                    `8" $${item.price8.toFixed(2)} | 12" $${item.price12.toFixed(2)}`}

                  {item.small !== undefined &&
                    item.large !== undefined &&
                    `Sm $${item.small.toFixed(2)} | Lg $${item.large.toFixed(2)}`}
                </span>
              </div>
            ))}
          </div>

          <a
            href="https://order.toasttab.com/online/new-york-deli"
            target="_blank"
            rel="noopener noreferrer"
            className="orderButton"
          >
            Order Online
          </a>
        </div>
      ))}
    </div>
  );
}

export default Menu;