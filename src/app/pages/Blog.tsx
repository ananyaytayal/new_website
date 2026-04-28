import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";

const blogPosts = [
  {
    id: 1,
    title: "Precision CNC Machining: The Future of Manufacturing",
    excerpt: "Explore how CNC technology is revolutionizing the manufacturing industry with unprecedented accuracy and efficiency.",
    content: "CNC (Computer Numerical Control) machining has transformed the manufacturing landscape. At Shri Laxmi Enterprise, we utilize state-of-the-art CNC machines to deliver precision components that meet the highest industry standards. Our expertise in CNC machining allows us to produce complex parts with micron-level accuracy, ensuring optimal performance in various applications.",
    image: "/blog/cnc-precision.jpg",
    date: "2024-04-15",
    tags: ["CNC", "Manufacturing", "Precision"],
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "Quality Assurance in Industrial Components",
    excerpt: "Understanding the importance of rigorous quality control in manufacturing high-performance industrial parts.",
    content: "Quality assurance is the cornerstone of our manufacturing process. Every component undergoes multiple inspection stages, from raw material verification to final dimensional checks. Our quality management system ensures that each part meets or exceeds customer specifications, guaranteeing reliability and performance in critical applications.",
    image: "/blog/quality-control.jpg",
    date: "2024-04-10",
    tags: ["Quality", "Inspection", "Standards"],
    readTime: "4 min read"
  },
  {
    id: 3,
    title: "Sustainable Manufacturing Practices",
    excerpt: "How we're implementing eco-friendly practices in our production processes.",
    content: "Sustainability is increasingly important in manufacturing. At Shri Laxmi Enterprise, we're committed to reducing our environmental footprint through efficient material usage, waste minimization, and energy-efficient processes. Our sustainable practices not only benefit the environment but also optimize costs and improve overall efficiency.",
    image: "/blog/sustainable.jpg",
    date: "2024-04-05",
    tags: ["Sustainability", "Environment", "Efficiency"],
    readTime: "6 min read"
  },
  {
    id: 4,
    title: "Innovation in Metal Fabrication",
    excerpt: "Exploring cutting-edge techniques in metal working and fabrication.",
    content: "Metal fabrication technology continues to evolve rapidly. Our investment in advanced machinery and skilled technicians allows us to offer innovative solutions for complex fabrication challenges. From laser cutting to precision welding, we combine traditional craftsmanship with modern technology to deliver exceptional results.",
    image: "/blog/fabrication.jpg",
    date: "2024-03-28",
    tags: ["Fabrication", "Innovation", "Technology"],
    readTime: "7 min read"
  }
];

export function Blog() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-brand-100 to-brand-400 bg-clip-text text-transparent mb-4">
            Our Blog
          </h1>
          <p className="text-xl text-brand-200 max-w-3xl mx-auto">
            Insights, innovations, and industry updates from Shri Laxmi Enterprise
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="bg-brand-800/50 border-brand-700 hover:bg-brand-800/70 transition-all duration-300 h-full">
                <div className="aspect-video bg-gradient-to-br from-brand-600 to-brand-800 rounded-t-lg flex items-center justify-center">
                  <div className="text-brand-300 text-center">
                    <div className="text-4xl mb-2">📷</div>
                    <div className="text-sm">{post.title.split(':')[0]}</div>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {post.readTime}
                    </Badge>
                    <span className="text-sm text-brand-400">{post.date}</span>
                  </div>
                  <CardTitle className="text-brand-100 hover:text-brand-300 transition-colors">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="text-brand-300">
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-brand-200 text-sm mb-4 line-clamp-3">
                    {post.content}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs border-brand-600 text-brand-300">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <button className="text-brand-300 hover:text-brand-100 transition-colors text-sm font-medium">
                    Read More →
                  </button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}