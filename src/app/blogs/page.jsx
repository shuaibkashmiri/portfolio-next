"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaCalendar, FaClock, FaTag, FaArrowLeft } from "react-icons/fa";

const BlogCard = ({ blog, index }) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/blog/${blog.slug}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onClick={handleClick}
      className="group cursor-pointer bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10 hover:border-purple-500/30 transition-all duration-300 h-full flex flex-col"
    >
      {/* Blog Image */}
      <div className="relative w-full h-48 overflow-hidden">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-purple-600/80 backdrop-blur-sm text-white rounded-full text-xs font-medium">
            <FaTag className="text-[10px]" />
            {blog.category}
          </span>
        </div>
        {/* Author Avatar */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1.5 border border-white/10">
          <div className="w-6 h-6 rounded-full bg-purple-600/20 flex items-center justify-center border border-purple-500/30">
            <span className="text-purple-400 text-xs font-bold">{(blog.author || "A").charAt(0)}</span>
          </div>
          <span className="text-white text-xs font-medium">{blog.author || "Author"}</span>
        </div>
      </div>

      {/* Blog Content */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors line-clamp-2">
          {blog.title}
        </h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-1">
          {blog.excerpt}
        </p>

        {/* Meta Info */}
        <div className="flex items-center gap-4 text-gray-500 text-xs pt-4 border-t border-white/5">
          <div className="flex items-center gap-1">
            <FaCalendar className="text-purple-400" />
            <span>{blog.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <FaClock className="text-purple-400" />
            <span>{blog.readTime}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function AllBlogsPage() {
  const router = useRouter();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch("/api/blogs", { cache: 'no-store' });
        const data = await res.json();
        // Sort by date descending (latest first)
        const sortedBlogs = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setBlogs(sortedBlogs);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const handleBack = () => {
    router.push("/#blogs");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center pt-20">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p>Loading blogs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <div className="mb-8">
          <button
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
          >
            <FaArrowLeft />
            Back to Home
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 text-center lg:text-left">
            All Blogs
          </h1>
          <p className="text-gray-400 text-base md:text-lg">
            Read all my articles and insights
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog, index) => (
            <BlogCard key={blog._id} blog={blog} index={index} />
          ))}
        </div>

        {blogs.length === 0 && (
          <div className="text-center text-gray-400 py-12">
            No blogs found
          </div>
        )}
      </div>
    </div>
  );
}
