/* ==========================================================================
   Climate Zone — Continuous Google Reviews Marquee Carousel
   Renders the 50 unique customer reviews into any [data-reviews-marquee]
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
    },
    {
      name: "Ravi Varman",
      meta: "9 months ago",
      url: "https://www.google.com/maps/contrib/112859106828036280188/reviews?hl=en-IN",
      text: "Best service best rate for all brand ac"
    },
    {
      name: "poorna chandran A",
      meta: "Local Guide · 4 years ago",
      url: "https://www.google.com/maps/contrib/114864342219395225221/reviews?hl=en-IN",
      text: "If you tell them, the courtesy and manner of coming and fixing the cooler at the specified time is good, And also Good quality of service, well All the best for your Patience Service Handling 👍🏻👍🏻👍🏻"
    },
    {
      name: "syed kani",
      meta: "10 months ago",
      url: "https://www.google.com/maps/contrib/110966540247798145303/reviews?hl=en-IN",
      text: "Neat and clean washing machine service thank you sir"
    },
    {
      name: "Anbu P",
      meta: "a year ago",
      url: "https://www.google.com/maps/contrib/102061966817395919735/reviews?hl=en-IN",
      text: "Recently i had bought Ac from Climate Zone , It’s been a very good service from them ."
    },
    {
      name: "Sathyaraj1311 P",
      meta: "3 years ago",
      url: "https://www.google.com/maps/contrib/116095657336943209491/reviews?hl=en-IN",
      text: "Good Appliances service in Erode surrounding best AC and washing machine service very punctual and professional service technician thank you for your best service sir"
    },
    {
      name: "Abdul Gaffar",
      meta: "4 years ago",
      url: "https://www.google.com/maps/contrib/106905084320467037348/reviews?hl=en-IN",
      text: "Blessed to have like this service center They are doing a very good job and they have more responsibilities on work such a brilliant workers"
    },
    {
      name: "RAHUL",
      meta: "2 years ago",
      url: "https://www.google.com/maps/contrib/115288449134516652467/reviews?hl=en-IN",
      text: "Best repair center friendly type geniune service affordable price"
    },
    {
      name: "Arunraj C",
      meta: "Local Guide · a year ago",
      url: "https://www.google.com/maps/contrib/105609272065423617614/reviews?hl=en-IN",
      text: "Nice service, I got my AC serived here. My AC is working as new now."
    },
    {
      name: "Madhesh A",
      meta: "3 years ago",
      url: "https://www.google.com/maps/contrib/113155268417822564682/reviews?hl=en-IN",
      text: "Thanks for your best AC installation and refrigeration service bro I will recommend this service for every one"
    },
    {
      name: "RAJ KUMAR",
      meta: "Local Guide · 2 years ago",
      url: "https://www.google.com/maps/contrib/104158770631030319279/reviews?hl=en-IN",
      text: "Best service by them, Actually it's good and professionally handled the issues!🥰🥰🥰"
    },
    {
      name: "Vignesh Eswaran",
      meta: "2 years ago",
      url: "https://www.google.com/maps/contrib/108427267552240515258/reviews?hl=en-IN",
      text: "Thank you for your Best AC installation service support i will recommend your service for my contact"
    },
    {
      name: "Praveen KA",
      meta: "3 years ago",
      url: "https://www.google.com/maps/contrib/105278483364572218862/reviews?hl=en-IN",
      text: "Best Air conditioning removing and installation service in erode thank you for your professional service work sir"
    },
    {
      name: "Bikash Biswal",
      meta: "a year ago",
      url: "https://www.google.com/maps/contrib/108897097021226265695/reviews?hl=en-IN",
      text: "Very well in customer responce and neat and clean work"
    },
    {
      name: "Tom Tom",
      meta: "2 years ago",
      url: "https://www.google.com/maps/contrib/102929661407024641093/reviews?hl=en-IN",
      text: "Thank you for your ac install thank you we will surely recommend your service Mohammed"
    },
    {
      name: "Mathes Waran",
      meta: "2 years ago",
      url: "https://www.google.com/maps/contrib/108390610454627733760/reviews?hl=en-IN",
      text: "AC service I will recommend climate zone for sure neat and proper installation service and polite response thank you mohammed"
    },
    {
      name: "Siva Kettavan",
      meta: "3 years ago",
      url: "https://www.google.com/maps/contrib/103359079971499794937/reviews?hl=en-IN",
      text: "Best AC installation and full service on time and nice technicians thank you for your service support mohammed"
    },
    {
      name: "Vinothkumar Mohan",
      meta: "Local Guide · 4 years ago",
      url: "https://www.google.com/maps/contrib/109980781734688012511/reviews?hl=en-IN",
      text: "Such a immense care taken by the service person. Phenomenal response. Value for money"
    },
    {
      name: "m.ruthresh kumar",
      meta: "3 years ago",
      url: "https://www.google.com/maps/contrib/106378015578030384458/reviews?hl=en-IN",
      text: "Good ac installation and refrigerator repair service bro I will surely recommend your services"
    },
    {
      name: "senthil nathan",
      meta: "4 years ago",
      url: "https://www.google.com/maps/contrib/107979103812937887885/reviews?hl=en-IN",
      text: "Very professional and scheduled.. Very important. Ontime arrival as mentioned. Highly recommended"
    },
    {
      name: "Maheshwari B",
      meta: "4 years ago",
      url: "https://www.google.com/maps/contrib/101370118193823606819/reviews?hl=en-IN",
      text: "Customer Service was excellent and satisfactory. Complaint was attended immediately."
    },
    {
      name: "MITTA BOY",
      meta: "2 years ago",
      url: "https://www.google.com/maps/contrib/107165024790512008231/reviews?hl=en-IN",
      text: "Best AC repair service at affordable price highly recommended"
    },
    {
      name: "Pandi Kumar",
      meta: "a year ago",
      url: "https://www.google.com/maps/contrib/116937491230027814613/reviews?hl=en-IN",
      text: "Good service center proper response"
    },
    {
      name: "Eshwari",
      meta: "3 years ago",
      url: "https://www.google.com/maps/contrib/105543176924839501082/reviews?hl=en-IN",
      text: "Good installation service best demo by the climate zone technician"
    },
    {
      name: "Perumal Kumar",
      meta: "3 years ago",
      url: "https://www.google.com/maps/contrib/114868066085402508693/reviews?hl=en-IN",
      text: "Good ac install in erode keep it up sir we support you bro"
    },
    {
      name: "Ajith Ak4242",
      meta: "3 years ago",
      url: "https://www.google.com/maps/contrib/111725543310221489037/reviews?hl=en-IN",
      text: "Best washing Machine service in erode area always recommend"
    },
    {
      name: "Laks Laks",
      meta: "Local Guide · 3 years ago",
      url: "https://www.google.com/maps/contrib/112166425696359351898/reviews?hl=en-IN",
      text: "Good ac and refrigerator service keep it up thank you for your service"
    },
    {
      name: "j christoper",
      meta: "a year ago",
      url: "https://www.google.com/maps/contrib/114792205783667588796/reviews?hl=en-IN",
      text: "Best ac service I will recommend this service provider"
    },
    {
      name: "Vignesh Nimal",
      meta: "3 years ago",
      url: "https://www.google.com/maps/contrib/111780913392686427401/reviews?hl=en-IN",
      text: "Good ac removing and fitting thank you for your service sir"
    },
    {
      name: "ubayathullah s.",
      meta: "4 years ago",
      url: "https://www.google.com/maps/contrib/102153726989958070476/reviews?hl=en-IN",
      text: "Good washing machine and fridge service and responsible service engineer explain every doubts keep to me growing"
    },
    {
      name: "Arun S",
      meta: "4 years ago",
      url: "https://www.google.com/maps/contrib/118074202368887293655/reviews?hl=en-IN",
      text: "Providing Best service in erode keep it up sir"
    },
    {
      name: "Senthil Kumar",
      meta: "2 years ago",
      url: "https://www.google.com/maps/contrib/100579825969291473841/reviews?hl=en-IN",
      text: "Thank you for fridge service bro keep it up"
    },
    {
      name: "Moleeshraj",
      meta: "3 years ago",
      url: "https://www.google.com/maps/contrib/114624660648808337444/reviews?hl=en-IN",
      text: "Best air conditioning service in erode"
    },
    {
      name: "ammu",
      meta: "6 years ago",
      url: "https://www.google.com/maps/contrib/106347177969536680441/reviews?hl=en-IN",
      text: "Best ac service in erode .they provide 24 hours ac service"
    },
    {
      name: "Karthik R",
      meta: "3 years ago",
      url: "https://www.google.com/maps/contrib/110729697556151790042/reviews?hl=en-IN",
      text: "Thank you for your ac installation and service bro"
    },
    {
      name: "Vijay Priya",
      meta: "4 years ago",
      url: "https://www.google.com/maps/contrib/115296490321321943152/reviews?hl=en-IN",
      text: "Best service and value for money"
    },
    {
      name: "Vicky 1997",
      meta: "3 years ago",
      url: "https://www.google.com/maps/contrib/110181132651080121142/reviews?hl=en-IN",
      text: "Good AC installation and service provider in erode"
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
