/* ==========================================================================
   Climate Zone — Continuous Google Reviews Marquee Carousel
   Renders the 14 unique customer reviews into any [data-reviews-marquee]
   container as a seamless, infinitely scrolling track (pauses on hover).
   ========================================================================== */

(() => {
  const REVIEWS = [
    {
      name: "Arjun Selvam",
      meta: "Google Review",
      url: "https://www.google.com/maps/contrib/102172331172395394817/reviews?hl=en-IN",
      text: "I am Arjun from Erode. I booked Climate Zone Services for my washing machine repair. The technician arrived, diagnosed the problem thoroughly, and repaired it accurately. He even waited to ensure the machine was running properly before leaving. The service was professional and courteous. I am totally satisfied with their work and will definitely recommend them to my friends and family. Keep up the great work...!!"
    },
    {
      name: "Partha Sarathi",
      meta: "Google Review",
      url: "https://www.google.com/maps/contrib/101736840493353423222/reviews?hl=en-IN",
      text: "Excellent and professional service we liked your service thank you."
    },
    {
      name: "Thirunavukkarasu B",
      meta: "7 months ago",
      url: "https://www.google.com/maps/contrib/103129585710776160949/reviews?hl=en-IN",
      text: "Recently had their service mohammad ismail came..he was genuine In approach explained the prices and process clearly..very good experience..price point is reasonable..keep up the good work.."
    },
    {
      name: "Velmurugan vm",
      meta: "a year ago",
      url: "https://www.google.com/maps/contrib/105419120993014505034/reviews?hl=en-IN",
      text: "Thank you for your proper response and professional installation for my panasonic air conditioner"
    },
    {
      name: "shanmugam m",
      meta: "2 years ago",
      url: "https://www.google.com/maps/contrib/111368987080291220832/reviews?hl=en-IN",
      text: "Best Ac installation and service support demo explained well thank you sir"
    },
    {
      name: "Dhiyaneshdeenu",
      meta: "10 months ago",
      url: "https://www.google.com/maps/contrib/117900415853402229618/reviews?hl=en-IN",
      text: "Neat and clean service very affordable and recommended washing machine service in erode area thank you mohammed sir"
    },
    {
      name: "Gokul Raj S",
      meta: "4 years ago",
      url: "https://www.google.com/maps/contrib/113626423129470444156/reviews?hl=en-IN",
      text: "I have called today and explained our washing machine repaired for last 1.5years above issue for water inlet valve & all wired damaged mouse. They ask send me photos I have shared photos once check the stock again call me after non and visit my home evening all work well done. Replaced item low cost and 6 month warranty bill also given."
    },
    {
      name: "Madhivanan S",
      meta: "6 months ago",
      url: "https://www.google.com/maps/contrib/104864941866613077644/reviews?hl=en-IN",
      text: "Good call response. Perfect work. Affordable cost compared to others"
    },
    {
      name: "Bala Viji",
      meta: "2 months ago · ₹1,000–1,500",
      url: "https://www.google.com/maps/contrib/110275382364498584484/reviews?hl=en-IN",
      text: "Neat Ac service and installation surely recommend for others thank you Mohammed sir"
    },
    {
      name: "ayyappan 10",
      meta: "a year ago",
      url: "https://www.google.com/maps/contrib/112507101229087360269/reviews?hl=en-IN",
      text: "My friend refered me this service center I will surely recommend for others forany kind of ac and washing machine repair thank you for your kind and proper service mohammed"
    },
    {
      name: "Panneer selvam",
      meta: "a year ago",
      url: "https://www.google.com/maps/contrib/109864828189974377794/reviews?hl=en-IN",
      text: "I had a Haier refrigerator that was in full dead condition. Climate zone was more helpful in refrigerator restoration in affordable price. In erode this is one of the best service."
    },
    {
      name: "abhith john anto",
      meta: "Local Guide · 2 years ago",
      url: "https://www.google.com/maps/contrib/104134231236511610920/reviews?hl=en-IN",
      text: "Called and raised service request for my AC, immediate and polite response from them. Technician uses proper tools and examines everything first and then starts the service, service cost is also fair and good, overall good service👍"
    },
    {
      name: "Savi Kumar",
      meta: "a year ago",
      url: "https://www.google.com/maps/contrib/114712323122397077747/reviews?hl=en-IN",
      text: "I ve got a very good quality in a service and spares. My ac is ready now for a good cooling.Thank you very much climate zone service point"
    },
    {
      name: "Indhu balakrishnan",
      meta: "Local Guide · 3 years ago",
      url: "https://www.google.com/maps/contrib/106699985926092558011/reviews?hl=en-IN",
      text: "Very good service provided by climate zone for our refrigerator issue.They were so professional and came on time. The service given was perfect and price was also reasonable."
    }
  ];

  const getInitials = (name) => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const STARS_SVG = `
    <span class="review-stars" aria-label="5 out of 5 stars">
      ${Array(5)
        .fill(
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'
        )
        .join("")}
    </span>
  `;

  const renderCard = (review, index, isClone) => {
    const tone = index % 2 === 1 ? "amber" : "teal";
    const tabindex = isClone ? ' tabindex="-1"' : "";
    const ariaHidden = isClone ? ' aria-hidden="true"' : "";
    return `
      <article class="review-card"${ariaHidden}>
        <div class="review-card-top">
          <div class="review-author">
            <span class="review-avatar ${tone}" aria-hidden="true">${escapeHtml(getInitials(review.name))}</span>
            <div>
              <a href="${escapeHtml(review.url)}" target="_blank" rel="noopener noreferrer" class="review-name"${tabindex}>${escapeHtml(review.name)}</a>
              <span class="review-meta">${escapeHtml(review.meta)}</span>
            </div>
          </div>
          <span class="review-google-badge" title="Verified Google Review">Google</span>
        </div>
        ${STARS_SVG}
        <p class="review-text">${escapeHtml(review.text)}</p>
      </article>
    `;
  };

  document.addEventListener("DOMContentLoaded", () => {
    const hosts = document.querySelectorAll("[data-reviews-marquee]");
    if (!hosts.length) return;

    const firstSet = REVIEWS.map((r, i) => renderCard(r, i, false)).join("");
    const cloneSet = REVIEWS.map((r, i) => renderCard(r, i, true)).join("");

    hosts.forEach((host) => {
      host.innerHTML = `
        <div class="reviews-track">
          <div class="reviews-group">${firstSet}</div>
          <div class="reviews-group" aria-hidden="true">${cloneSet}</div>
        </div>
      `;
    });
  });
})();
