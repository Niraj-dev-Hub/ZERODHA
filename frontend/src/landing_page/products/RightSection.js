import React from 'react';


function RightSection(
  {
  imageUrl,
  productName,
  productDescription,
  learnMore,
  
  }
) {
    return (  
      <section className="container product-section">
        <div className="row product-section__row product-section__row--reverse">
          <div className="product-section__details text-muted">
            <h2 className="fs-4">{productName}</h2>
            <p>{productDescription}</p>
            <div className="product-section__links">
              <a href={learnMore}>Learn More</a>
            </div>
          </div>
          <div className="product-section__visual">
            <img src={imageUrl} alt={`${productName} platform`} />
          </div>
        </div>
      </section>
    );
}

export default  RightSection ;