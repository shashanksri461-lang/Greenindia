import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, User, Clock, ChevronRight, Sparkles, X, Loader2, MessageSquare, Plus } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { cn } from '../lib/utils';

const initialBlogPosts = [
  {
    id: 1,
    title: "Transforming Patna's Urban Landscape: Our Vision for 2026",
    excerpt: "How vertical gardens and sustainable water features are changing the way we live in Bihar's capital.",
    content: "Patna is witnessing a green revolution. With the rise of urban density, the need for innovative landscaping solutions has never been higher. At Green India Green Services, we are pioneering the use of vertical gardens and automated musical fountains to create pockets of serenity in the bustling city. Our vision for 2026 includes transforming 100+ commercial rooftops into lush green hubs, reducing the city's heat island effect while providing residents with beautiful outdoor spaces. We are also integrating IoT-based irrigation systems that save up to 40% more water compared to traditional methods.",
    author: "Shashank Srivastava",
    date: "March 10, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1200&auto=format&fit=crop",
    category: "Urban Planning"
  },
  {
    id: 2,
    title: "The Science of Musical Fountains: Art Meets Engineering",
    excerpt: "A deep dive into the technology behind Patna's most beautiful water displays.",
    content: "Musical fountains are more than just water and lights; they are a complex symphony of hydraulic engineering and digital synchronization. Each jet is controlled by a high-speed solenoid valve that responds in milliseconds to the rhythm of the music. Our latest project at the Patna Riverfront uses a 512-channel DMX controller to manage 200+ RGBW LED lights and 50 variable-frequency pumps. This allows for fluid, organic movements that mimic the grace of a dancer. Maintenance is key—we use ultrasonic sensors to monitor water levels and automated chemical dosing systems to keep the water crystal clear.",
    author: "Technical Team",
    date: "March 5, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1590059390192-363665306634?q=80&w=1200&auto=format&fit=crop",
    category: "Engineering"
  },
  {
    id: 3,
    title: "Why Farmhouse Construction is Patna's Newest Trend",
    excerpt: "Exploring the shift towards luxury rural living and how we're building the future of leisure.",
    content: "The post-pandemic world has seen a massive surge in demand for farmhouses on the outskirts of Patna. People are looking for escapes that offer both luxury and a connection to nature. We specialize in 'Turnkey Farmhouse Solutions'—from soil testing and architectural design to the final landscaping and interior decor. Our farmhouses feature sustainable bamboo cottages, organic kitchen gardens, and private wave pools. We use locally sourced materials like Bihar's famous stone and timber to ensure the structures blend seamlessly with the rural environment while providing modern comforts like high-speed internet and smart home automation.",
    author: "Design Lead",
    date: "February 28, 2026",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop",
    category: "Construction"
  }
];

export default function Blog() {
  const [posts, setPosts] = useState(initialBlogPosts);
  const [selectedPost, setSelectedPost] = useState<typeof initialBlogPosts[0] | null>(null);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...new Set(posts.map(p => p.category))];
  const filteredPosts = activeCategory === 'All' ? posts : posts.filter(p => p.category === activeCategory);
  const featuredPost = posts[0];

  const generateAIPost = async () => {
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Generate a detailed and professional blog post about 'Sustainable Landscaping Practices in Patna'. Include specific local insights, tips for Bihar's climate, and how Green India Green Services can help.",
        config: {
          systemInstruction: "You are an expert content creator for Green India Green Services. Generate structured blog post data in JSON format.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              excerpt: { type: Type.STRING },
              content: { type: Type.STRING },
              category: { type: Type.STRING },
              readTime: { type: Type.STRING }
            },
            required: ["title", "excerpt", "content", "category", "readTime"]
          }
        }
      });

      const data = JSON.parse(response.text);
      const newPost = {
        id: posts.length + 1,
        ...data,
        author: "Gemini AI",
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1200&auto=format&fit=crop"
      };

      setPosts([newPost, ...posts]);
    } catch (error) {
      console.error("Generation Error:", error);
      alert("Failed to generate AI post. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const summarizeWithAI = async (post: typeof initialBlogPosts[0]) => {
    setIsSummarizing(true);
    setAiSummary(null);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Summarize this blog post in 3 bullet points, focusing on the key takeaways for a potential client:
        
        Title: ${post.title}
        Content: ${post.content}`,
        config: {
          systemInstruction: "You are a helpful AI assistant for Green India Green Services, a premier landscaping and construction company in Patna. Provide concise, professional summaries.",
        }
      });
      
      setAiSummary(response.text || "Could not generate summary.");
    } catch (error) {
      console.error("AI Error:", error);
      setAiSummary("Sorry, I couldn't generate a summary at this time. Please try again later.");
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">Our Blog</h1>
              <p className="text-xl text-slate-600 max-w-2xl">
                Stories of transformation, technical insights, and the future of green living in Bihar.
              </p>
            </motion.div>
          </div>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={generateAIPost}
            disabled={isGenerating}
            className="inline-flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-slate-900/20 hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-emerald-400" />
                Generate AI Post
              </>
            )}
          </motion.button>
        </div>

        {/* Featured Post */}
        {!isGenerating && activeCategory === 'All' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-20 bg-white rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 flex flex-col lg:flex-row group"
          >
            <div className="lg:w-1/2 h-80 lg:h-auto overflow-hidden">
              <img 
                src={featuredPost.image} 
                alt={featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:w-1/2 p-10 md:p-16 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-emerald-600 text-xs font-bold uppercase tracking-widest mb-6">
                <span className="px-3 py-1 bg-emerald-50 rounded-full">Featured Story</span>
                <span>{featuredPost.category}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight group-hover:text-emerald-600 transition-colors">
                {featuredPost.title}
              </h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed line-clamp-3">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                    {featuredPost.author[0]}
                  </div>
                  <div>
                    <div className="text-slate-900 font-bold">{featuredPost.author}</div>
                    <div className="text-slate-400 text-sm">{featuredPost.date}</div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedPost(featuredPost)}
                  className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-slate-900/10"
                >
                  Read Article
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2.5 rounded-2xl font-bold transition-all text-sm",
                activeCategory === cat 
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20" 
                  : "bg-white text-slate-600 border border-slate-100 hover:border-emerald-200"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 flex flex-col group hover:shadow-xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md text-emerald-600 text-xs font-bold rounded-full uppercase tracking-wider shadow-sm">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-4 text-slate-400 text-xs mb-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> {post.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> {post.readTime}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-slate-600 mb-8 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="mt-auto flex items-center justify-between">
                  <button 
                    onClick={() => setSelectedPost(post)}
                    className="inline-flex items-center gap-2 text-emerald-600 font-bold hover:gap-3 transition-all"
                  >
                    Read More <ChevronRight className="w-4 h-4" />
                  </button>
                  
                  <button 
                    onClick={() => {
                      setSelectedPost(post);
                      summarizeWithAI(post);
                    }}
                    className="p-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors"
                    title="AI Summary"
                  >
                    <Sparkles className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal for Post Content */}
        <AnimatePresence>
          {selectedPost && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  setSelectedPost(null);
                  setAiSummary(null);
                }}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-white w-full max-w-4xl max-h-[90vh] rounded-[3rem] shadow-2xl overflow-hidden flex flex-col"
              >
                <button 
                  onClick={() => {
                    setSelectedPost(null);
                    setAiSummary(null);
                  }}
                  className="absolute top-6 right-6 z-10 p-2 bg-white/20 backdrop-blur-md text-white hover:bg-white/40 rounded-full transition-all"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="overflow-y-auto">
                  <div className="relative h-80">
                    <img 
                      src={selectedPost.image} 
                      alt={selectedPost.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                  </div>

                  <div className="px-8 md:px-16 pb-16 -mt-20 relative">
                    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100">
                      <div className="flex flex-wrap items-center gap-6 text-slate-400 text-sm mb-6">
                        <span className="flex items-center gap-2">
                          <User className="w-4 h-4 text-emerald-500" /> {selectedPost.author}
                        </span>
                        <span className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-emerald-500" /> {selectedPost.date}
                        </span>
                        <span className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-emerald-500" /> {selectedPost.readTime}
                        </span>
                      </div>

                      <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
                        {selectedPost.title}
                      </h2>

                      {/* AI Summary Box */}
                      {(isSummarizing || aiSummary) && (
                        <div className="mb-10 bg-emerald-50 rounded-3xl p-8 border border-emerald-100 relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-4">
                            <Sparkles className="w-6 h-6 text-emerald-300" />
                          </div>
                          <h4 className="flex items-center gap-2 text-emerald-700 font-bold mb-4">
                            Gemini AI Insight
                          </h4>
                          {isSummarizing ? (
                            <div className="flex items-center gap-3 text-emerald-600">
                              <Loader2 className="w-5 h-5 animate-spin" />
                              <span className="font-medium">Analyzing content...</span>
                            </div>
                          ) : (
                            <div className="text-emerald-800 leading-relaxed whitespace-pre-line">
                              {aiSummary}
                            </div>
                          )}
                        </div>
                      )}

                      <div className="prose prose-slate prose-lg max-w-none">
                        <p className="text-slate-600 leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:text-emerald-600 first-letter:mr-3 first-letter:float-left">
                          {selectedPost.content}
                        </p>
                      </div>

                      <div className="mt-12 pt-12 border-t border-slate-100 flex items-center justify-between">
                        <button className="flex items-center gap-2 text-slate-400 hover:text-emerald-600 transition-colors font-medium">
                          <MessageSquare className="w-5 h-5" /> 12 Comments
                        </button>
                        <div className="flex gap-4">
                          {["Share", "Save"].map(action => (
                            <button key={action} className="px-6 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-all">
                              {action}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* AI Assistant Floating Button */}
        <div className="fixed bottom-8 right-8 z-50">
          <button className="bg-slate-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all group relative">
            <Sparkles className="w-6 h-6" />
            <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-slate-900 px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-100">
              Ask Gemini about our services
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
