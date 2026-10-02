import { notFound } from "next/navigation";

import Navbar from "@/components/Navbar";
import JournalPostContent from "@/components/JournalPostContent";

import { journalPosts } from "@/data/journalPosts";

type JournalPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const JournalPostPage = async ({
  params,
}: JournalPostPageProps) => {
  const { slug } = await params;

  const post = journalPosts.find(
    (item) => item.slug === slug
  );

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">
      <Navbar />

      <JournalPostContent post={post} />
    </main>
  );
};

export default JournalPostPage;