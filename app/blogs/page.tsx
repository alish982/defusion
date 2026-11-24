import type { Metadata } from 'next';

import LayoutWrapper from '@/components/layouts/LayoutWrapper';
import { blogs } from '@/data/blogs';

import BlogsHero from './_components/BlogsHero';
import BlogsListSection from './_components/BlogsListSection';
import FeaturedBlogSection from './_components/FeaturedBlogSection';

const featuredBlog = blogs[0];

export const metadata: Metadata = {
  title: 'Blogs & Articles | DEEPFUSION AI Labs',
  description:
    'Blogs, articles, press and updates from the DeepFusion AI Labs research group.',
};

export default function BlogsPage() {
  return (
    <main className="pt-32 pb-16 md:pt-43 md:pb-21 bg-black">
      <LayoutWrapper>
        <BlogsHero />
        {featuredBlog && (
          <div className="mt-10 md:mt-16">
            <FeaturedBlogSection blog={featuredBlog} />
          </div>
        )}
        <div className="mt-12 md:mt-20">
          <BlogsListSection blogs={blogs} />
        </div>
      </LayoutWrapper>
    </main>
  );
}
