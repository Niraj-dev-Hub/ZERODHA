import React from "react";

function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <section className="container product-section">
      <div className="row product-section__row">
        <div className="product-section__visual">
          <img src={imageUrl} alt={`${productName} platform`} />
        </div>
        <div className="product-section__details text-muted">
          <h2 className="fs-4">{productName}</h2>
          <p>{productDescription}</p>

          <div className="product-section__links">
            <a href={tryDemo}>Try Demo</a>
            <a href={learnMore}>Learn More</a>
          </div>
          <div className="product-section__badges">
            <a href={googlePlay}>
              <img src="media/images/googlePlayBadge.svg" alt="Get it on Google Play" />
            </a>
            <a href={appStore}>
              <img src="media/images/appstoreBadge.svg" alt="Download on the App Store" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeftSection;
