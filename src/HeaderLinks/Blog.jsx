import React, { useMemo, useState } from "react";
import Header from "../User/Header";
import { MdOutlineMailOutline } from "react-icons/md";
import "./Blog.css";

const CATEGORIES = ["All", "Recipes", "Tips", "Guides", "News"];


const POSTS = [
    {
        id: 1,
        title: "10 Quick Weeknight Dinners Under 30 Minutes",
        excerpt: "Short on time but big on flavor? These quick dinners are perfect for busy nights and hungry bellies.",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop",
        author: "Maya Kapoor",
        category: "Recipes",
    },
    {
        id: 2,
        title: "The Ultimate Guide to Pantry Essentials",
        excerpt: "Stock smart: the spices, grains, and sauces that unlock 100+ quick meals—TasteTrove style.",
        image: "https://simple-veganista.com/wp-content/uploads/2019/06/tsv-pantry-page.jpg",
        author: "Armaan Desai",
        category: "Guides",
    },
    {
        id: 3,
        title: "5 Baking Mistakes (and How to Fix Them)",
        excerpt: "Flat cakes? Tough cookies? Here’s how to rescue your bakes without starting over.",
        image: "https://blog.aapkabazar.co/wp-content/uploads/2025/03/BLOG-82-1024x512.jpg",
        author: "Nina Patel",
        category: "Tips",
    },
    {
        id: 4,
        title: "What’s Fresh This Season: Late Summer Picks",
        excerpt: "Shop the season: berries, corn, and herbs—plus ideas to make them shine.",
        image: "https://cdn.mos.cms.futurecdn.net/63GwHSLcuKCouxMRCpT3S6.jpg",
        author: "Team TasteTrove",
        category: "News",
    },
    {
        id: 5,
        title: "Vegetarian Protein: Delicious, Balanced & Easy",
        excerpt: "Hit your protein goals with beans, paneer, and tofu—no compromise on taste.",
        image: "https://images.immediate.co.uk/production/volatile/sites/30/2024/12/Plant-based-protein700-e945d29.jpg?quality=90&fit=700,350",
        author: "Karan Shah",
        category: "Guides",
    },
    {
        id: 6,
        title: "Dessert Trends 2025: Burnt Basque 2.0?",
        excerpt: "From yuzu to miso caramel—here's what’s sweet (and trending) this year.",
        image: "https://www.littlesweetbaker.com/wp-content/uploads/2023/05/basque-burnt-cheesecake-1.jpg",
        author: "Team TasteTrove",
        category: "News",
    },
    {
        id: 7,
        title: "South-Indian Breakfast You’ll Love",
        excerpt: "Idli, dosa, upma—light, crisp, and comforting. Our tested tips included.",
        image: "https://www.tastingtable.com/img/gallery/15-indian-breakfasts-you-need-to-try-at-least-once/l-intro-1671483071.jpg",
        author: "Priya Menon",
        category: "Recipes",
    },
    {
        id: 8,
        title: "Knife Skills 101: Slice Smarter",
        excerpt: "Safer, faster chopping with a few simple adjustments to grip and motion.",
        image: "https://www.heart.org/en/-/media/AHA/Recipe/Article-Images/KnifeSkills.jpg?h=417&w=740&sc_lang=en",
        author: "Chef Aarav",
        category: "Tips",
    },
    {
        id: 9,
        title: "Meal Prep for Busy Weeks (Without Boredom)",
        excerpt: "Cook once, eat all week—without repeating the same flavors.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop",
        author: "Team TasteTrove",
        category: "Guides",
    },
];

const Blog = () => {
    const [active, setActive] = useState("All");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState({ text: "", type: "" });

    const filtered = useMemo(
        () => (active === "All" ? POSTS : POSTS.filter((p) => p.category === active)),
        [active]
    );

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email.trim() !== "") {
            setMessage({ text: "✅ Thank you for subscribing!", type: "success" });
            setEmail("");
            setTimeout(() => setMessage({ text: "", type: "" }), 2000);
        } else {
            setMessage({ text: "❌ Please enter a valid email.", type: "error" });
            setTimeout(() => setMessage({ text: "", type: "" }), 2000);
        }
    };

    return (
        <>
            <Header />

            {/* HERO */}
            <section className="blog-hero">
                <div className="blog-hero__content container">
                    <span className="pill">TasteTrove Blog</span>
                    <h1>Fresh ideas, seasonal finds, and cook-better tips.</h1>
                    <p>
                        Explore chef-tested recipes, smart kitchen tips, and guides that
                        make every meal delightful.
                    </p>

                    <div className="hero-actions">
                        <a href="#posts" className="btn btn--primary">Explore Posts</a>
                        <a href="#subscribe" className="btn btn--ghost">Subscribe</a>
                    </div>
                </div>

                <div className="blog-hero__image">
                    <img
                        src="https://media.istockphoto.com/id/2149807258/photo/the-chef-throws-fresh-aromatic-parsley-into-the-scrambled-eggs-in-a-hot-frying-pan-with-his.jpg?s=612x612&w=0&k=20&c=zLDqALtQ9A7Pbx9laP-Ni985GMGu0_ncDHtXT5mlPB0="
                        alt="Fresh ingredients and cookware"
                        loading="eager"
                    />
                </div>
            </section>

            {/* FILTERS */}
            <section className="filters" id="posts">
                <div className="filters-bar container">
                    {CATEGORIES.map((c) => (
                        <button
                            key={c}
                            className={`filter-btn ${active === c ? "is-active" : ""}`}
                            onClick={() => setActive(c)}
                            type="button"
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </section>

            {/* POSTS GRID */}
            <section className="posts-grid">
                <div className="container">
                    <div className="grid">
                        {filtered.map((post) => (
                            <a key={post.id} href={`/blog/${post.id}`} className="post-card">
                                <div className="thumb">
                                    <img src={post.image} alt={post.title} loading="lazy" />
                                    <span className="chip">{post.category}</span>
                                </div>
                                <div className="body">
                                    <h3>{post.title}</h3>
                                    <p>{post.excerpt}</p>
                                    <div className="meta">
                                        <span>{post.author}</span>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>

                    <div className="pagination">
                        <button className="page-btn" disabled>Prev</button>
                        <button className="page-btn is-active">1</button>
                        <button className="page-btn">2</button>
                        <button className="page-btn">3</button>
                        <button className="page-btn">Next</button>
                    </div>
                </div>
            </section>

            {/* SUBSCRIBE */}
            <section className="subscribe" id="subscribe">
                <div className="subscribe-card">
                    <h4>Get the latest from TasteTrove</h4>
                    <p>Weekly recipes, seasonal picks, and kitchen tips—straight to your inbox.</p>

                    <form onSubmit={handleSubscribe} className="subscribe-form">
                        <div className="input-wrapper">
                            <MdOutlineMailOutline className="email-icon" />
                            <input
                                type="email"
                                placeholder="Enter your email"
                                aria-label="Email address"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <button type="submit" className="btn btn--primary">Subscribe</button>
                    </form>

                    {message.text && (
                        <small className={`subscribe-msg ${message.type}`}>
                            {message.text}
                        </small>
                    )}

                    <small>No spam. Unsubscribe anytime</small>
                </div>
            </section>
        </>
    );
};

export default Blog;
