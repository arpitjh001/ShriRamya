import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CalendarDays, Crown, Loader2, Mail } from 'lucide-react';
import { insiderAPI, productsAPI } from '../services/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import ProductCard, { ProductCardSkeleton } from '../components/ProductCard';
import RecentlyViewed from '../components/RecentlyViewed';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../components/ui/carousel';
import SEOMeta from '../components/SEOMeta';
import { toast } from 'sonner';
import { cn } from '../utils';

const IMG = '/images/home';

const featuredCollectionTiles = [
  {
    title: 'Wedding Couture',
    subtitle: 'Regal silhouettes for grand ceremonies',
    image: `${IMG}/wedding-couture.webp`,
    link: '/luxury-collection',
  },
  {
    title: 'Heirloom Sarees',
    subtitle: 'Handloom drapes with intricate zari work',
    image: `${IMG}/heirloom-sarees.webp`,
    link: '/category/sarees',
  },
  {
    title: 'Festive Classics',
    subtitle: 'Curated edits for every celebration',
    image: `${IMG}/festive-classics.webp`,
    link: '/category/festive-wear',
  },
];

// The first tile leads the grid at double size.
const categoryTiles = [
  { name: 'Sarees', category: 'sarees' },
  { name: 'Kurta Sets', category: 'kurta-sets' },
  { name: 'Co-ord Sets', category: 'coord-sets' },
  { name: 'Short Kurtis', category: 'short-kurtis' },
  { name: 'Ready-to-Wear Sarees', category: 'ready-to-wear-sarees' },
  { name: 'Dupattas', category: 'dupattas' },
  { name: 'Lounge Wear', category: 'lounge-wear' },
  { name: 'Unstitched Suits', category: 'unstitched-suits' },
].map((tile) => ({ ...tile, image: `${IMG}/${tile.category}.webp` }));

const homeLifestyleTiles = [
  {
    name: 'Bedsheets',
    category: 'bedsheets',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1600&q=80',
  },
  {
    name: 'Pillow Covers',
    category: 'pillow-covers',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80',
  },
  {
    name: 'Cushion Covers',
    category: 'cushion-covers',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1600&q=80',
  },
];

const jewelleryTiles = [
  { name: 'Statement Collections', category: 'jewellery', image: `${IMG}/jewellery-statement.webp` },
  { name: 'Earrings & Jhumkas', category: 'earrings', image: `${IMG}/jewellery-earrings.webp` },
  { name: 'Luxury Bangles', category: 'bangles', image: `${IMG}/jewellery-bangles.webp` },
];

const promotions = [
  {
    title: 'Royal Wedding Edit',
    detail: 'Exclusive bridal arrivals with hand embroidery and pure silk.',
  },
  {
    title: 'Spring Festive Capsule',
    detail: 'Statement pieces in jewel tones with limited seasonal drops.',
  },
  {
    title: 'Artisan Signature Week',
    detail: 'Spotlight on handcrafted pieces from regional ateliers.',
  },
];

const insiderBenefits = [
  {
    title: 'Weekly Collection Note',
    detail: 'A once-a-week digest with newly launched collections and fresh arrivals.',
    icon: CalendarDays,
  },
  {
    title: 'Early Access',
    detail: 'Private previews for festive edits, limited drops, and premium launches.',
    icon: Crown,
  },
  {
    title: 'Editorial Styling',
    detail: 'Curated notes on what to wear, gift, and collect next.',
    icon: Mail,
  },
];

const insiderInterestOptions = [
  { value: 'women-wear', label: 'Women Wear' },
  { value: 'festive-wear', label: 'Festive Wear' },
  { value: 'jewellery', label: 'Jewellery' },
  { value: 'home-lifestyle', label: 'Home Lifestyle' },
];

const categoryPath = (slug) => `/category/${encodeURIComponent(slug)}`;

// One quiet entrance used across the page: a short fade and rise, once.
const Reveal = ({ delay = 0, className, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

const Section = ({ className, children, ...props }) => (
  <section className={cn('scroll-mt-20 px-6 py-20 md:px-12 md:py-32 lg:px-20', className)} {...props}>
    <div className="mx-auto max-w-[1360px]">{children}</div>
  </section>
);

const SectionHeader = ({ eyebrow, title, children, className }) => (
  <Reveal className={cn('mb-12 max-w-2xl md:mb-16', className)}>
    <p className="eyebrow mb-4">{eyebrow}</p>
    <h2 className="text-4xl leading-[1.05] text-primary md:text-6xl">{title}</h2>
    {children && <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">{children}</p>}
  </Reveal>
);

// Photograph with its caption set below, so nothing sits on top of the image.
const PhotoLink = ({ to, image, name, detail, className, frameClassName, large = false }) => (
  <Link to={to} className={cn('group flex h-full flex-col', className)}>
    <div className={cn('overflow-hidden rounded-sm bg-muted', frameClassName)}>
      <img
        src={image}
        alt={name}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-1000 ease-luxury group-hover:scale-[1.02]"
      />
    </div>
    <div className="flex items-baseline justify-between gap-4 pt-4">
      <h3 className={cn('leading-tight text-foreground transition-colors group-hover:text-primary', large ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl')}>
        {name}
      </h3>
      <ArrowRight
        className="hidden h-4 w-4 shrink-0 text-gold-deep transition-transform duration-500 group-hover:translate-x-1 sm:block"
        strokeWidth={1.5}
      />
    </div>
    {detail && <p className="mt-1 text-sm text-muted-foreground">{detail}</p>}
  </Link>
);

const inputClass =
  'h-12 rounded-none border-0 border-b border-foreground/40 px-0 text-base focus-visible:border-primary focus-visible:ring-0 focus-visible:ring-offset-0 md:text-base';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [insiderForm, setInsiderForm] = useState({
    firstName: '',
    email: '',
    interests: ['women-wear', 'festive-wear'],
  });
  const [insiderSubmitting, setInsiderSubmitting] = useState(false);
  const [insiderSuccess, setInsiderSuccess] = useState(false);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const [featured, trending] = await Promise.all([
          productsAPI.getAll({ category: 'regal', limit: 4 }),
          productsAPI.getAll({ category: 'most-desired', limit: 4 }),
        ]);
        setFeaturedProducts((featured.data || []).filter(p => p.status === 'published'));
        setTrendingProducts((trending.data || []).filter(p => p.status === 'published'));
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();

    // Reset scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  const toggleInsiderInterest = (value) => {
    setInsiderForm((current) => ({
      ...current,
      interests: current.interests.includes(value)
        ? current.interests.filter((entry) => entry !== value)
        : [...current.interests, value],
    }));
  };

  const handleInsiderSubmit = async (event) => {
    event.preventDefault();

    if (!insiderForm.email.trim()) {
      toast.error('Please enter your email address');
      return;
    }

    setInsiderSubmitting(true);

    try {
      await insiderAPI.subscribe({
        firstName: insiderForm.firstName,
        email: insiderForm.email,
        interests: insiderForm.interests,
        source: 'homepage',
        signupPage: 'homepage',
      });

      setInsiderSuccess(true);
      setInsiderForm((current) => ({
        ...current,
        email: '',
      }));
      toast.success('You are now part of the Insider Circle');
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message || 'Unable to join the Insider Circle');
    } finally {
      setInsiderSubmitting(false);
    }
  };

  const [leadCategory, ...otherCategories] = categoryTiles;

  return (
    <MotionConfig reducedMotion="user">
      <SEOMeta
        title="Premium Indian Handloom Sarees & Ethnic Wear"
        description="Shop authentic Banarasi silk sarees, designer kurtis, and handcrafted ethnic wear at ShriRamya."
        url="/"
        type="website"
      />

      {/* Hero */}
      <section className="relative h-[88svh] min-h-[560px] overflow-hidden bg-charcoal">
        <video
          key={reduceMotion ? 'still' : 'moving'}
          autoPlay={!reduceMotion}
          muted
          loop
          playsInline
          poster={`${IMG}/hero-poster.webp`}
          preload={reduceMotion ? 'none' : 'auto'}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
        >
          <source src="/videos/hero_background.mp4" type="video/mp4" />
        </video>
        {/* Scrims keep the navigation and headline legible over the film */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-charcoal/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-charcoal/85 via-charcoal/45 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 px-6 pb-12 md:px-12 md:pb-16 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
            className="mx-auto flex max-w-[1360px] flex-col gap-8 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="eyebrow mb-4 text-ivory">Luxury Indian Atelier</p>
              <h1 className="text-6xl leading-[0.95] text-ivory sm:text-7xl lg:text-8xl">Timeless Elegance</h1>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button data-testid="hero-shop-button" asChild size="lg" className="h-12 bg-ivory text-charcoal hover:bg-royal-gold">
                <Link to="/category/sarees">Shop Sarees</Link>
              </Button>
              <Button
                data-testid="hero-lookbook-button"
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-ivory/70 text-ivory hover:border-ivory hover:bg-ivory hover:text-charcoal"
              >
                <Link to="/products">Explore Collection</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Opening statement */}
      <section className="px-6 py-20 md:px-12 md:py-32">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="text-balance font-heading text-3xl leading-snug text-foreground md:text-5xl md:leading-[1.2]">
            Discover ShriRamya, where Indian heritage meets modern elegance through timeless craftsmanship, refined
            beauty, and effortless grace.
          </p>
        </Reveal>
      </section>

      {/* Category Lookbook */}
      <Section id="lookbook" className="pt-0 md:pt-0">
        <SectionHeader eyebrow="Category Showcase" title="Lookbook Highlights" />
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-8 md:gap-y-14 lg:grid-cols-4">
          <Reveal className="col-span-2 lg:row-span-2">
            <PhotoLink
              to={categoryPath(leadCategory.category)}
              image={leadCategory.image}
              name={leadCategory.name}
              large
              frameClassName="aspect-[4/5] lg:aspect-auto lg:min-h-0 lg:flex-1 lg:basis-0"
            />
          </Reveal>
          {otherCategories.map((tile, index) => {
            const isWide = index === otherCategories.length - 1;
            return (
              <Reveal key={tile.category} delay={(index % 2) * 0.1} className={isWide ? 'col-span-2' : undefined}>
                <PhotoLink
                  to={categoryPath(tile.category)}
                  image={tile.image}
                  name={tile.name}
                  frameClassName={isWide ? 'aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1 lg:basis-0' : 'aspect-[4/5]'}
                />
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Semi Precious Jewellery */}
      <Section id="jewellery" className="border-t border-accent/40">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <div className="aspect-[4/5] overflow-hidden rounded-sm bg-muted">
              <img
                src={`${IMG}/jewellery.webp`}
                alt="Model wearing a gemstone necklace and jhumkas"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeader eyebrow="Heritage Ornamentation" title="Semi Precious Jewellery" className="mb-10 md:mb-12">
              Ethereal craftsmanship meets modern brilliance. Each ornament is a tribute to the storied traditions of
              Indian royale.
            </SectionHeader>
            <ul className="border-t border-accent/60">
              {jewelleryTiles.map((tile) => (
                <li key={tile.category} className="border-b border-accent/60">
                  <Link to={categoryPath(tile.category)} className="group flex items-center gap-5 py-5 md:gap-8">
                    <img
                      src={tile.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-20 w-20 shrink-0 rounded-sm object-cover md:h-28 md:w-28"
                    />
                    <h3 className="flex-1 text-2xl text-foreground transition-colors group-hover:text-primary md:text-3xl">
                      {tile.name}
                    </h3>
                    <ArrowRight
                      className="h-5 w-5 shrink-0 text-gold-deep transition-transform duration-500 group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Home & Lifestyle */}
      <Section id="home-lifestyle" className="border-t border-accent/40">
        <SectionHeader eyebrow="The Home Atelier" title="Living In Grandeur">
          From artisanal textiles to heritage accents, discover luxury pieces choreographed to elevate your sanctuary.
        </SectionHeader>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-8">
          {homeLifestyleTiles.map((tile, index) => (
            <Reveal key={tile.category} delay={index * 0.1} className={index === 0 ? 'col-span-2' : undefined}>
              <PhotoLink
                to={categoryPath(tile.category)}
                image={tile.image}
                name={tile.name}
                frameClassName="h-64 sm:h-80 lg:h-[460px]"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Featured Collections */}
      <Section id="luxury-collection" className="border-t border-accent/40">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow="Featured Collections" title="Curated For Grand Occasions" className="mb-0 md:mb-0">
            Hand-picked ensembles that define the essence of luxury and celebration.
          </SectionHeader>
          <Link to="/luxury-collection" className="link-rule shrink-0 self-start md:self-auto">
            Explore Luxury Edit <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          {featuredCollectionTiles.map((tile, index) => (
            <Reveal key={tile.title} delay={index * 0.1} className={['', 'md:pt-16', 'md:pt-32'][index]}>
              <PhotoLink
                to={tile.link}
                image={tile.image}
                name={tile.title}
                detail={tile.subtitle}
                frameClassName="aspect-[4/5]"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Trending Products */}
      {(loading || trendingProducts.length > 0) && (
        <Section className="border-t border-accent/40">
          <Carousel opts={{ align: 'start' }}>
            <div className="mb-12 flex items-end justify-between gap-6 md:mb-16">
              <SectionHeader eyebrow="Trending Right Now" title="The Modern Muse" className="mb-0 md:mb-0">
                Curated pieces that are defining contemporary luxury across the globe.
              </SectionHeader>
              <div className="hidden gap-3 sm:flex">
                <CarouselPrevious className="static h-11 w-11 translate-y-0 border-accent" />
                <CarouselNext className="static h-11 w-11 translate-y-0 border-accent" />
              </div>
            </div>
            {loading ? (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8 xl:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
              </div>
            ) : (
              <CarouselContent className="-ml-4 md:-ml-8" data-testid="trending-products-grid">
                {trendingProducts.map((product) => (
                  <CarouselItem key={product.id} className="basis-1/2 pl-4 md:basis-1/3 md:pl-8 xl:basis-1/4">
                    <ProductCard product={product} />
                  </CarouselItem>
                ))}
              </CarouselContent>
            )}
          </Carousel>
        </Section>
      )}

      {/* Regal edit: fetched but not yet shown on the live site, so it stays hidden here too */}
      <div className="hidden">
        <h2>Regal Masterpieces</h2>
        <Link data-testid="view-all-products-button" to="/products">View Entire Trousseau</Link>
        <div data-testid="featured-products-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Seasonal highlights (also the target of the navbar's Regional Collections link) */}
      <section id="regional-collections" className="scroll-mt-20 bg-primary text-primary-foreground">
        <div className="grid lg:grid-cols-2">
          <img
            src={`${IMG}/craft.webp`}
            alt="Hand-embroidered roses and zari on a pink silk lehenga"
            loading="lazy"
            decoding="async"
            className="h-[420px] w-full object-cover lg:h-full lg:max-h-[960px]"
          />
          <Reveal className="px-6 py-20 md:px-12 md:py-28 lg:px-20">
            <p className="eyebrow mb-4 text-accent">Royal Traditions</p>
            <h2 className="text-4xl leading-[1.05] md:text-6xl">Seasonal Atelier Highlights</h2>
            <p className="mt-6 max-w-xl text-base text-primary-foreground/85 md:text-lg">
              Limited-edition capsule releases inspired by the rhythmic beauty of our heritage. Rare hand-embroidery,
              pure gold zari, and fabrics sourced from India's most legendary looms.
            </p>
            <dl className="mt-12 max-w-xl border-t border-accent/50">
              {promotions.map((promo) => (
                <div key={promo.title} className="border-b border-accent/50 py-6">
                  <dt className="font-heading text-2xl">{promo.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-primary-foreground/80 md:text-base">{promo.detail}</dd>
                </div>
              ))}
            </dl>
            <Button
              data-testid="about-us-button"
              asChild
              size="lg"
              className="mt-12 h-12 bg-ivory text-charcoal hover:bg-royal-gold"
            >
              <Link to="/about">Our Craft Story</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Insider Circle */}
      <Section>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHeader eyebrow="Insider Circle" title="Become An Insider" className="mb-10 md:mb-12">
              Not just a newsletter, but a private front row pass to Shri Ramya: weekly collection notes, early-access
              drops, and editorial styling cues worth opening.
            </SectionHeader>
            <ul className="border-t border-accent/60">
              {insiderBenefits.map(({ title, detail, icon: Icon }) => (
                <li key={title} className="flex gap-5 border-b border-accent/60 py-5">
                  <Icon className="mt-1 h-5 w-5 shrink-0 text-gold-deep" strokeWidth={1.5} />
                  <div>
                    <p className="font-heading text-xl font-medium text-foreground">{title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:pt-10">
            <h3 className="text-3xl leading-tight text-foreground md:text-4xl">Join for curated updates, not noise</h3>
            <p className="mt-4 text-sm text-muted-foreground md:text-base">
              We send a weekly roundup when new collections land. Tell us what you care about so your notes can become
              more tailored over time.
            </p>

            <form className="mt-10 space-y-8" onSubmit={handleInsiderSubmit}>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="insider-first-name" className="text-sm text-muted-foreground">First name</label>
                  <Input
                    id="insider-first-name"
                    type="text"
                    autoComplete="given-name"
                    value={insiderForm.firstName}
                    onChange={(event) => setInsiderForm((current) => ({ ...current, firstName: event.target.value }))}
                    placeholder="Aarohi"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="insider-email" className="text-sm text-muted-foreground">Email</label>
                  <Input
                    id="insider-email"
                    type="email"
                    autoComplete="email"
                    value={insiderForm.email}
                    onChange={(event) => {
                      setInsiderSuccess(false);
                      setInsiderForm((current) => ({ ...current, email: event.target.value }));
                    }}
                    placeholder="you@example.com"
                    data-testid="newsletter-input"
                    className={inputClass}
                  />
                </div>
              </div>

              <fieldset>
                <legend className="mb-3 text-sm text-muted-foreground">What interests you most?</legend>
                <div className="flex flex-wrap gap-2.5">
                  {insiderInterestOptions.map((option) => {
                    const active = insiderForm.interests.includes(option.value);
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleInsiderInterest(option.value)}
                        className={cn(
                          'min-h-10 rounded-md border px-4 py-2 text-sm',
                          active
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-accent/60 text-foreground hover:border-primary'
                        )}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <Button
                type="submit"
                data-testid="newsletter-subscribe-button"
                size="lg"
                disabled={insiderSubmitting}
                className="h-12 w-full sm:w-auto sm:px-12"
              >
                {insiderSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Joining the circle
                  </>
                ) : (
                  'Join Circle'
                )}
              </Button>

              <p className={cn('text-sm', insiderSuccess ? 'text-secondary' : 'text-muted-foreground')} aria-live="polite">
                {insiderSuccess
                  ? 'You are in. Watch for a welcome email and then one thoughtfully curated note each week.'
                  : 'Privacy is our philosophy. One weekly update, no clutter, and an unsubscribe link in every email.'}
              </p>
            </form>
          </div>
        </div>
      </Section>

      <RecentlyViewed />
    </MotionConfig>
  );
};

export default HomePage;
