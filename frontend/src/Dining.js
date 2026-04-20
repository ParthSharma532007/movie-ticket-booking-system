import React from 'react';

function Dining() {
  return (
    <section className="dining-section">
      <span className="dining-sparkle sparkle-left" aria-hidden="true">✦</span>
      <span className="dining-sparkle sparkle-right" aria-hidden="true">✦</span>

      <div className="dining-hero-card">
        <h1>Discover restaurants, explore menus, book tables - all in one place</h1>
        <div className="search-bar">
          <span className="search-icon" aria-hidden="true">🔎</span>
          <input type="text" placeholder="Search for a restaurant name" />
        </div>
      </div>

      <div className="dining-specials">
        <h2 className="section-title">
          Enjoy iconic District specials
          <span className="underline"></span>
        </h2>

        <div className="specials-grid">
          <article className="special-card">
            <h3>Signature packages</h3>
            <p>Curated menus & selections across the best spots in town</p>
            <div className="polaroid tilt-left">
              <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=420&h=320&fit=crop" alt="Signature dining" />
            </div>
          </article>

          <article className="special-card">
            <h3>Peak hour booking</h3>
            <p>Skip the queue - priority entry at top restaurants</p>
            <div className="polaroid tilt-center">
              <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=420&h=320&fit=crop" alt="Peak hour booking" />
            </div>
          </article>

          <article className="special-card">
            <h3>On-the-house</h3>
            <p>Complimentary delights along with your favourite meals</p>
            <div className="polaroid tilt-right">
              <img src="https://th.bing.com/th/id/OIP.1OfEqRP_UiT9Wcq6kiTjeQHaE8?w=236&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" />
            </div>
          </article>
        </div>
      </div>

      <div className="dining-deals">
        <h2 className="section-title">
          Grab great deals and unlock extra savings
          <span className="underline"></span>
        </h2>

        <div className="deals-grid">
          <article className="deal-card">
            <div className="deal-copy">
              <h3>Up to 50% OFF</h3>
              <p>Get more for less on your dining bill.</p>
            </div>
            <div className="polaroid tilt-left">
              <img src="https://d1csarkz8obe9u.cloudfront.net/posterpreviews/50%25-meal-discount-foods-design-template-475fe84ee7a5cfcb0136962add9c174a_screen.jpg?ts=1721572232" />
            </div>
          </article>

          <article className="deal-card">
            <div className="deal-copy">
              <h3>Buffets</h3>
              <p>Indulge in incredible buffets - book now, eat happy.</p>
            </div>
            <div className="polaroid tilt-right">
              <img src="https://th.bing.com/th/id/OIP.VbbE-3ke4cH1QUk0k1ORaQHaE8?w=242&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Dining;
