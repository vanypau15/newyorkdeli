import React from "react";

function MenuItem({
  name,
  price,
  priceXL,
  price8,
  price12,
  small,
  large,
}) {
  return (
    <div className="menuItem">
      <span className="menuItemName">{name}</span>

      <span className="menuItemPrice">
        {price !== undefined && `$${price.toFixed(2)}`}

        {priceXL !== undefined && `XL $${priceXL.toFixed(2)}`}

        {price8 !== undefined &&
          price12 !== undefined &&
          `8" $${price8.toFixed(2)} | 12" $${price12.toFixed(2)}`}

        {small !== undefined &&
          large !== undefined &&
          `Sm $${small.toFixed(2)} | Lg $${large.toFixed(2)}`}
      </span>
    </div>
  );
}

export default MenuItem;