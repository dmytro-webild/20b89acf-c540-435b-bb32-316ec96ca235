"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumLargeSizeMediumTitles"
        background="noiseDiagonalGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Menu",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Fahad Mint Mart"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars",
      }}
      title="Refresh Your Senses with Mint Mart"
      description="Serving the coolest, freshest Mint Mart Garitas and sodas in town. Taste the spark in every sip."
      buttons={[
        {
          text: "View Menu",
          href: "#pricing",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/drinks-fresh-summer-drink-refreshing-summer-vibes-concept_185193-111100.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-traveling-without-covid_23-2149077813.jpg",
          alt: "Happy customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/couple-enjoying-drinks-restaurant_23-2149269143.jpg",
          alt: "Satisfied patron",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-with-afro-haircut-yellow-t-shirt-holding-cup-coffee_273609-21601.jpg",
          alt: "Cool drink enthusiast",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiley-woman-holding-coffee-cup_23-2148610248.jpg",
          alt: "Refreshment seeker",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-drinking-matcha-latte-healthy-iced-drink_169016-48660.jpg",
          alt: "Regular visitor",
        },
      ]}
      avatarText="Loved by 500+ happy customers"
      marqueeItems={[
        {
          type: "text",
          text: "Fresh Mint",
        },
        {
          type: "text",
          text: "Cold Soda",
        },
        {
          type: "text",
          text: "Spicy Kick",
        },
        {
          type: "text",
          text: "Ice Slush",
        },
        {
          type: "text",
          text: "Premium Taste",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="Crafted with Passion, Served with Cool."
      tag="About Us"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          price: "170",
          name: "Mint Mart Garita",
          features: [
            "Classic Mint Flavor",
            "Refreshing",
          ],
          buttons: [
            {
              text: "Order Now",
            },
          ],
        },
        {
          id: "p2",
          price: "120",
          name: "Lemon Soda",
          features: [
            "Tangy & Cool",
            "Refreshing",
          ],
          buttons: [
            {
              text: "Order Now",
            },
          ],
        },
        {
          id: "p3",
          price: "140",
          name: "Mirchi Soda",
          features: [
            "Spicy Kick",
            "Unique Twist",
          ],
          buttons: [
            {
              text: "Order Now",
            },
          ],
        },
        {
          id: "p4",
          price: "200",
          name: "Sprite Mint Garita",
          features: [
            "Fizzy Sprite Base",
            "Extra Mint",
          ],
          buttons: [
            {
              text: "Order Now",
            },
          ],
        },
        {
          id: "p5",
          price: "150",
          name: "Blue Berry Slush",
          features: [
            "Ice Cold",
            "Sweet & Tangy",
          ],
          buttons: [
            {
              text: "Order Now",
            },
          ],
        },
        {
          id: "p6",
          price: "150",
          name: "Matqa Soda",
          features: [
            "Traditional Soda",
            "Chilled",
          ],
          buttons: [
            {
              text: "Order Now",
            },
          ],
        },
      ]}
      title="Our Rate List"
      description="Refreshing choices for every mood."
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Ali Raza",
          handle: "@ali_raza",
          testimonial: "The best Mint Garita in town! Always fresh.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pleasant-looking-woman-adores-coffee-holds-takeaway-cup-smiles-pleasantly-wears-yellow-hat-striped-sweater-poses-pink-wall-enjoys-smell_273609-33508.jpg",
        },
        {
          id: "2",
          name: "Sara Khan",
          handle: "@sara_k",
          testimonial: "Mirchi Soda is a game changer. Amazing taste.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-pretty-girl-talking-mobile-phone-drinking-smoothie-while-standing-table-cafe_231208-983.jpg",
        },
        {
          id: "3",
          name: "Ahmed Noor",
          handle: "@ahmed_n",
          testimonial: "Very refreshing, specially on hot days.",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-drinking-coffee-urban-cafe_158595-684.jpg",
        },
        {
          id: "4",
          name: "Fatima Zahra",
          handle: "@fatima_z",
          testimonial: "Great variety, loved the Blue Berry Slush.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-best-friends-having-cocktail_23-2148238268.jpg",
        },
        {
          id: "5",
          name: "Zaid Malik",
          handle: "@zaid_m",
          testimonial: "Consistent taste, wonderful service.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-woman-posing-together-retro-style-with-beverage_23-2149525829.jpg",
        },
      ]}
      showRating={true}
      title="What Our Fans Say"
      description="Don't just take our word for it—check out what our regulars are saying about their favorite drinks."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "FoodPanda",
        "Cheetay",
        "Careem Food",
        "Bykea",
        "EatOye",
        "SwiftPay",
        "Easypaisa",
      ]}
      title="Trusted Delivery Partners"
      description="We deliver fresh drinks right to your doorstep via these partners."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Do you offer home delivery?",
          content: "Yes, we are available on major food delivery platforms.",
        },
        {
          id: "f2",
          title: "How to pay via Easypaisa?",
          content: "Send payment to Ghulam Rasool at 0311-0074083.",
        },
        {
          id: "f3",
          title: "Are your drinks freshly made?",
          content: "We prepare every drink on-site for optimal freshness.",
        },
      ]}
      title="Frequently Asked Questions"
      faqsAnimation="slide-up"
      description="Got questions? We've got answers."
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      title="Our Beverage Insights"
      blogs={[
        {
          id: "b1",
          category: "Tips",
          title: "Health Benefits of Fresh Mint",
          excerpt: "Why mint is the perfect summer cooler.",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-green-plant-indoors_23-2148965608.jpg",
          authorName: "Fahad",
          authorAvatar: "http://img.b2bpic.net/free-photo/smiling-handsome-bearded-african-american-businessman-brown-classic-jacket-isolated-dark-background_613910-6626.jpg",
          date: "Oct 1, 2023",
        },
        {
          id: "b2",
          category: "Recipes",
          title: "The Art of Soda Mixing",
          excerpt: "How we create our signature Mirchi Soda.",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-melon-kombucha-glass_23-2149704023.jpg",
          authorName: "Fahad",
          authorAvatar: "http://img.b2bpic.net/free-photo/confident-successful-middle-aged-business-leader_1262-4872.jpg",
          date: "Oct 5, 2023",
        },
        {
          id: "b3",
          category: "News",
          title: "New Summer Menu 2024",
          excerpt: "Introducing our latest slush variants.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-drink-bananas-arrangement_23-2148922336.jpg",
          authorName: "Fahad",
          authorAvatar: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-with-drink_23-2149061558.jpg",
          date: "Oct 10, 2023",
        },
      ]}
      description="Tips, recipes, and news from behind the counter."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Contact"
      title="Visit or Pay Us"
      description="Easypaisa: Ghulam Rasool - 0311-0074083. Reach out for bulk orders or queries."
      imageSrc="http://img.b2bpic.net/free-photo/portrait-handsome-successful-bearded-south-asian-young-indian-freelancer-blue-jeans-shirt-sitting-night-club-against-bar-counter-with-cocktail-having-rest_627829-5102.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Menu",
              href: "#pricing",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Easypaisa",
              href: "#",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Mint Mart"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
