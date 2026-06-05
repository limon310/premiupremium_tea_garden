export default function PremiumTeaHomepage() {
  const categories = [
    {
      title: 'Black Tea',
      image:
        'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Green Tea',
      image:
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Herbal Tea',
      image:
        'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Gift Collection',
      image:
        'https://images.unsplash.com/photo-1464306076886-da185f6a9d05?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const products = [
    {
      name: 'Premium Black Tea',
      price: '৳850',
      image:
        'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Organic Green Tea',
      price: '৳950',
      image:
        'https://images.unsplash.com/photo-1512568400610-62da28bc8a13?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Lemon Tea Blend',
      price: '৳720',
      image:
        'https://images.unsplash.com/photo-1523920290228-4f321a939b4c?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Garden Fresh Tea',
      price: '৳1100',
      image:
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const reviews = [
    {
      name: 'Rahim Ahmed',
      text: 'One of the freshest tea experiences I have ever had. The aroma feels truly authentic.',
    },
    {
      name: 'Nusrat Jahan',
      text: 'Beautiful packaging and premium quality tea. The website also feels luxurious.',
    },
    {
      name: 'Mahin Hasan',
      text: 'You can actually feel the tea garden story in every cup.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#1B4332] font-sans overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#F5F1E8]/80 border-b border-[#d9d3c8]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black tracking-wide">Golden Leaf Tea</h1>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#" className="hover:text-[#D4A373] transition">Home</a>
            <a href="#" className="hover:text-[#D4A373] transition">Shop</a>
            <a href="#" className="hover:text-[#D4A373] transition">Our Garden</a>
            <a href="#" className="hover:text-[#D4A373] transition">About</a>
            <a href="#" className="hover:text-[#D4A373] transition">Blog</a>
            <a href="#" className="hover:text-[#D4A373] transition">Contact</a>
          </nav>

          <div className="flex items-center gap-4 text-sm font-semibold">
            <button className="hover:text-[#D4A373]">Search</button>
            <button className="hover:text-[#D4A373]">Cart</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop"
            alt="Tea Garden"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-32 lg:py-40 grid lg:grid-cols-2 gap-16 items-center text-white">
          <div>
            <p className="uppercase tracking-[5px] text-[#D4A373] mb-4 text-sm">
              100% Organic Tea
            </p>

            <h2 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              From Our Tea Garden To Your Cup
            </h2>

            <p className="text-lg text-gray-200 leading-relaxed max-w-xl mb-8">
              Freshly harvested premium tea directly from the heart of Bangladesh.
              Crafted with tradition, nature, and passion.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-[#D4A373] hover:bg-[#bb8b5e] transition px-8 py-4 rounded-full font-semibold text-black">
                Shop Now
              </button>

              <button className="border border-white hover:bg-white hover:text-black transition px-8 py-4 rounded-full font-semibold">
                Explore Garden
              </button>
            </div>
          </div>

          <div className="hidden lg:flex justify-end">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl w-[350px] space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/20 pb-4">
                <span>Fresh Harvest</span>
                <span>✔</span>
              </div>

              <div className="flex items-center justify-between border-b border-white/20 pb-4">
                <span>Hand Picked</span>
                <span>✔</span>
              </div>

              <div className="flex items-center justify-between">
                <span>Premium Quality</span>
                <span>✔</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Strip */}
      <section className="bg-[#1B4332] text-white py-5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-sm font-semibold tracking-wide">
          <div>100% Organic</div>
          <div>Fresh Harvest</div>
          <div>Premium Quality</div>
          <div>Free Delivery</div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[4px] text-[#D4A373] text-sm mb-4">
            Tea Collection
          </p>

          <h3 className="text-4xl md:text-5xl font-black">
            Explore Our Tea Collection
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((item) => (
            <div
              key={item.title}
              className="relative rounded-3xl overflow-hidden group h-[420px] shadow-xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-black/40" />

              <div className="absolute bottom-6 left-6 text-white">
                <h4 className="text-3xl font-bold mb-3">{item.title}</h4>
                <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#D4A373] transition">
                  Explore
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-14">
            <div>
              <p className="uppercase tracking-[4px] text-[#D4A373] text-sm mb-3">
                Best Selling
              </p>

              <h3 className="text-4xl md:text-5xl font-black text-[#1B4332]">
                Our Premium Teas
              </h3>
            </div>

            <button className="border border-[#1B4332] px-6 py-3 rounded-full font-semibold hover:bg-[#1B4332] hover:text-white transition">
              View All Products
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div
                key={product.name}
                className="bg-[#F5F1E8] rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 transition duration-300"
              >
                <div className="overflow-hidden h-[300px]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-110 transition duration-700"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-[#D4A373] font-semibold">
                      ★★★★★
                    </span>

                    <span className="font-bold">{product.price}</span>
                  </div>

                  <h4 className="text-2xl font-bold mb-5">{product.name}</h4>

                  <button className="w-full bg-[#1B4332] text-white py-3 rounded-full hover:bg-[#143024] transition font-semibold">
                    Add To Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <img
            src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1400&auto=format&fit=crop"
            alt="Tea Garden Story"
            className="rounded-[40px] shadow-2xl h-[650px] w-full object-cover"
          />
        </div>

        <div>
          <p className="uppercase tracking-[4px] text-[#D4A373] text-sm mb-4">
            Our Legacy
          </p>

          <h3 className="text-5xl font-black leading-tight mb-8">
            A Legacy Rooted In Nature
          </h3>

          <p className="text-lg leading-relaxed text-gray-700 mb-6">
            For generations, our family has cultivated tea with care, tradition,
            and passion. Every leaf is handpicked from our lush tea garden,
            ensuring authentic flavor and unmatched freshness.
          </p>

          <p className="text-lg leading-relaxed text-gray-700 mb-10">
            We believe tea is more than a drink — it is an experience, a story,
            and a connection to nature.
          </p>

          <button className="bg-[#1B4332] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#143024] transition">
            Discover Our Story
          </button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#1B4332] text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[4px] text-[#D4A373] text-sm mb-4">
              Why Choose Us
            </p>

            <h3 className="text-5xl font-black">
              Crafted With Excellence
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              'Direct From Garden',
              'Chemical Free',
              'Handpicked Leaves',
              'Fresh Packaging',
            ].map((feature) => (
              <div
                key={feature}
                className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/10 hover:-translate-y-2 transition"
              >
                <div className="text-5xl mb-5">🍃</div>
                <h4 className="text-2xl font-bold mb-4">{feature}</h4>
                <p className="text-gray-300 leading-relaxed">
                  Premium quality tea carefully prepared to deliver freshness and
                  rich aroma.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brewing Experience */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="uppercase tracking-[4px] text-[#D4A373] text-sm mb-4">
            Brewing Experience
          </p>

          <h3 className="text-5xl font-black leading-tight mb-8">
            Experience The Perfect Brew
          </h3>

          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <h4 className="font-bold text-2xl mb-2">Ideal Temperature</h4>
              <p>80°–90°C for a smooth and balanced flavor.</p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <h4 className="font-bold text-2xl mb-2">Steeping Time</h4>
              <p>3–5 minutes to unlock the full aroma and richness.</p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <h4 className="font-bold text-2xl mb-2">Best Served</h4>
              <p>Enjoy with honey, lemon, or simply pure and natural.</p>
            </div>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=1400&auto=format&fit=crop"
            alt="Tea Cup"
            className="rounded-[40px] shadow-2xl h-[650px] w-full object-cover"
          />
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[4px] text-[#D4A373] text-sm mb-4">
              Testimonials
            </p>

            <h3 className="text-5xl font-black text-[#1B4332]">
              What Our Customers Say
            </h3>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="bg-[#F5F1E8] p-10 rounded-[35px] shadow-lg"
              >
                <div className="text-[#D4A373] text-xl mb-5">★★★★★</div>

                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  “{review.text}”
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-[#1B4332] text-white flex items-center justify-center font-bold text-xl">
                    {review.name.charAt(0)}
                  </div>

                  <div>
                    <h4 className="font-bold text-lg">{review.name}</h4>
                    <p className="text-sm text-gray-500">Tea Lover</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-[#D4A373] text-sm mb-4">
            Gallery
          </p>

          <h3 className="text-5xl font-black">
            Inside Our Tea Garden
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1523920290228-4f321a939b4c?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1200&auto=format&fit=crop',
          ].map((img, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-[30px] shadow-lg h-[350px]"
            >
              <img
                src={img}
                alt="Tea"
                className="w-full h-full object-cover hover:scale-110 transition duration-700"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Subscription Banner */}
      <section className="relative py-28">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1600&auto=format&fit=crop"
            alt="Subscription"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative max-w-4xl mx-auto px-6 text-center text-white">
          <p className="uppercase tracking-[4px] text-[#D4A373] text-sm mb-4">
            Monthly Subscription
          </p>

          <h3 className="text-5xl md:text-6xl font-black leading-tight mb-8">
            Get Fresh Tea Delivered Every Month
          </h3>

          <p className="text-lg text-gray-300 mb-10 leading-relaxed">
            Join our premium tea subscription and enjoy exclusive blends,
            seasonal collections, and fresh deliveries.
          </p>

          <button className="bg-[#D4A373] text-black px-8 py-4 rounded-full font-bold hover:bg-[#bb8b5e] transition">
            Subscribe Now
          </button>
        </div>
      </section>

      {/* Blog */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-16 flex-wrap gap-6">
            <div>
              <p className="uppercase tracking-[4px] text-[#D4A373] text-sm mb-4">
                Tea Journal
              </p>

              <h3 className="text-5xl font-black text-[#1B4332]">
                Latest Articles
              </h3>
            </div>

            <button className="border border-[#1B4332] px-6 py-3 rounded-full hover:bg-[#1B4332] hover:text-white transition font-semibold">
              Read More Blogs
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              'Benefits of Green Tea',
              'How Premium Tea Is Made',
              'Best Morning Tea Rituals',
            ].map((blog) => (
              <div
                key={blog}
                className="bg-[#F5F1E8] rounded-[35px] overflow-hidden shadow-lg"
              >
                <img
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop"
                  alt={blog}
                  className="h-[250px] w-full object-cover"
                />

                <div className="p-8">
                  <p className="text-sm text-[#D4A373] font-semibold mb-3">
                    Tea Knowledge
                  </p>

                  <h4 className="text-3xl font-black mb-4">{blog}</h4>

                  <p className="text-gray-700 leading-relaxed mb-6">
                    Discover tea culture, brewing techniques, and health benefits
                    from our experts.
                  </p>

                  <button className="font-semibold hover:text-[#D4A373] transition">
                    Read Article →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-[#1B4332] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="uppercase tracking-[4px] text-[#D4A373] text-sm mb-4">
            Stay Connected
          </p>

          <h3 className="text-5xl font-black mb-8">
            Join Our Tea Community
          </h3>

          <p className="text-lg text-gray-300 mb-10 leading-relaxed">
            Subscribe to receive updates, tea brewing tips, and exclusive offers.
          </p>

          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-5 rounded-full text-black outline-none"
            />

            <button className="bg-[#D4A373] text-black px-8 py-5 rounded-full font-bold hover:bg-[#bb8b5e] transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#10281f] text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="text-3xl font-black mb-6">Golden Leaf Tea</h3>
            <p className="text-gray-400 leading-relaxed">
              Premium organic tea directly from our family tea garden to your
              home.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-gray-400">
              <li>Home</li>
              <li>Shop</li>
              <li>About</li>
              <li>Blog</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6">Customer Support</h4>
            <ul className="space-y-3 text-gray-400">
              <li>FAQs</li>
              <li>Shipping</li>
              <li>Returns</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6">Follow Us</h4>
            <ul className="space-y-3 text-gray-400">
              <li>Facebook</li>
              <li>Instagram</li>
              <li>YouTube</li>
              <li>TikTok</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center text-gray-500 text-sm px-6">
          © 2026 Golden Leaf Tea. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
