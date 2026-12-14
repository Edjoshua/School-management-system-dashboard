import HeroSection from "@/components/School-Management-system-blog/HeroSection";
import ArticleCard from "@/components/School-Management-system-blog/ArticleCard";
import TestimonialCard from "@/components/School-Management-system-blog/TestimonialCard";
import RecentPost from "@/components/School-Management-system-blog/RecentPost";
import Footer from "@/components/School-Management-system-blog/Footer";

const articles = [
	{
		title: "The Importance of Extracurricular Activities",
		excerpt: "Extracurricular activities play a significant role in student development.",
		image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
		author: { name: "John Doe", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" },
		tags: ["Extracurricular", "Development"],
	},
	{
		title: "Upcoming Science Fair!",
		excerpt: "Join us for the annual Science Fair on March 15th.",
		image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
		author: { name: "Jane Smith", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" },
		tags: ["Events", "Science"],
	},
];

const testimonials = [
	{ name: "Emily R.", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80", rating: 5, text: "The best school experience ever!" },
	{ name: "Michael T.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80", rating: 5, text: "Amazing teachers and facilities." },
	{ name: "Sara K.", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80", rating: 5, text: "I love the community spirit here!" },
];

const recentPosts = [
	{
		author: { name: "Anna L.", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80", role: "Posted in Calculus" },
		image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
		caption: "Group projects are always fun!",
		tags: ["Projects", "Collaboration"],
	},
	{
		author: { name: "Rob E.", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80", role: "Posted in Library" },
		image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80",
		caption: "Make use of the library resources!",
		tags: ["Study", "Library"],
	},
];

const Blogs = () => (
	<div className="w-full">
		<HeroSection />

		<section className="mt-10 sm:mt-12">
			<div className="mb-6">
				<h2 className="mb-2 text-2xl font-bold sm:text-3xl">Latest Articles</h2>
				<p className="text-muted-foreground">Explore the most recent insights and updates.</p>
			</div>
			<div className="grid gap-4 lg:grid-cols-2 sm:gap-6">
				{articles.map((article) => (
					<ArticleCard key={article.title} {...article} />
				))}
			</div>
		</section>

		<section className="mt-12 sm:mt-16">
			<div className="text-center mb-8">
				<h2 className="mb-2 text-2xl font-bold sm:text-3xl">What Our Students Say</h2>
				<p className="text-muted-foreground">Testimonials from our school community.</p>
			</div>
			<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 sm:gap-6">
				{testimonials.map((testimonial) => (
					<TestimonialCard key={testimonial.name} {...testimonial} />
				))}
			</div>
		</section>

		<section className="mt-12 sm:mt-16">
			<div className="text-center mb-8">
				<h2 className="mb-2 text-2xl font-bold sm:text-3xl">Recent Posts</h2>
				<p className="text-muted-foreground">Check out what our students are sharing.</p>
			</div>
			<div className="mx-auto grid max-w-4xl gap-4 lg:grid-cols-2 sm:gap-6">
				{recentPosts.map((post) => (
					<RecentPost key={post.caption} {...post} />
				))}
			</div>
		</section>

		<Footer />
	</div>
);

export default Blogs;
