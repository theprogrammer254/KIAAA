"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

interface NewsArticle {
  id: string
  title: string
  slug: string
  content: string
  category: string
  created_at: string
  author: string
}

const articles: NewsArticle[] = [
  {
    id: "1",
    title: "Navigating Your First Job Search in Kenya: A Complete Guide",
    slug: "navigating-first-job-search-kenya-complete-guide",
    content: `In today's competitive job market, landing your first job can be both exciting and daunting. This comprehensive guide will walk you through every step of the job search process in Kenya, from preparing your application materials to acing interviews and negotiating your offer.

## 1. Self-Assessment and Goal Setting

Before you start applying, take time to assess your skills, interests, and career goals. What industries interest you? What are your strengths? Use tools like career assessments or speak with mentors to gain clarity.

## 2. Building a Strong Resume and Cover Letter

Your resume should highlight relevant experience, education, and skills. Tailor it for each application. Include quantifiable achievements and use action verbs.

## 3. Networking and Building Connections

Networking is crucial in Kenya's job market. Attend industry events, join professional groups like KIAAA, and connect with alumni. LinkedIn is a powerful tool for professional networking.

## 4. Job Search Strategies

Use multiple channels: job boards, company websites, recruitment agencies, and personal networks. Set daily goals for applications.

## 5. Interview Preparation

Research the company, prepare for common questions, and practice your responses. Be ready to discuss your strengths and how they align with the role.

## 6. Following Up and Negotiation

Send thank-you notes after interviews. When you receive an offer, evaluate it carefully and negotiate if appropriate.

Remember, persistence is key. Many successful professionals faced rejection before landing their dream job. Stay positive and keep learning.`,
    category: "news",
    created_at: "2024-03-15T00:00:00Z",
    author: "Dr. Sarah Wanjiku"
  },
  {
    id: "2",
    title: "The Impact of Technology on Kenya's Job Market in 2024",
    slug: "impact-technology-kenya-job-market-2024",
    content: `Technology is transforming Kenya's job market at an unprecedented pace. From fintech innovations to remote work trends, understanding these changes is essential for job seekers.

The rise of digital platforms has created new opportunities in tech, e-commerce, and digital services. Companies are increasingly looking for candidates with digital skills.

Remote work has become more prevalent, opening doors for talent across regions. However, it also increases competition.

Emerging sectors like AI, blockchain, and green energy are creating high-demand roles.

To stay competitive, focus on continuous learning and adaptability.`,
    category: "news",
    created_at: "2024-03-12T00:00:00Z",
    author: "David Kiprop"
  },
  {
    id: "3",
    title: "From Campus to Corporate: How KIAA Helped Me Land My Dream Job",
    slug: "campus-corporate-kiaaa-success-story",
    content: `My journey from university to my first corporate role was challenging, but KIAA provided the support I needed.

As a computer science graduate, I struggled to find relevant opportunities. Through KIAAA's mentorship program, I connected with industry professionals who guided my career path.

The internship database helped me find meaningful opportunities, and the skill development workshops improved my technical abilities.

Networking events led to valuable connections, and the application tracking system kept me organized.

Today, I'm thriving in my role at a leading tech company, and I credit KIAAA for providing the foundation for my success.`,
    category: "news",
    created_at: "2024-03-10T00:00:00Z",
    author: "Michael Oduya"
  },
  {
    id: "4",
    title: "Essential Digital Skills Every Kenyan Graduate Needs in 2024",
    slug: "essential-digital-skills-kenyan-graduates-2024",
    content: `In today's digital economy, certain skills are non-negotiable for career success.

## 1. Digital Literacy
Basic computer skills, online safety, and digital communication.

## 2. Data Analysis
Understanding data visualization and basic analytics tools.

## 3. Digital Marketing
Social media management, SEO, and content creation.

## 4. Coding and Programming
Even basic coding knowledge is valuable.

## 5. Cloud Computing
Familiarity with platforms like AWS or Google Cloud.

## 6. Cybersecurity Awareness
Understanding online threats and best practices.

Invest in continuous learning through online courses, certifications, and practical projects.`,
    category: "news",
    created_at: "2024-03-08T00:00:00Z",
    author: "Grace Achieng"
  }
]

export default function NewsDetailPage() {
  const params = useParams()
  const [article, setArticle] = useState<NewsArticle | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const foundArticle = articles.find(a => a.slug === params.slug)
    setArticle(foundArticle || null)
    setIsLoading(false)
  }, [params.slug])

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </>
    )
  }

  if (!article) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-muted-foreground">Article not found</p>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-coffee-brown text-white py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-block px-3 py-1 bg-ghost-white text-coffee-brown text-sm rounded-full font-medium mb-4">
              {article.category}
            </span>
            <h1 className="text-4xl font-bold mb-4">{article.title}</h1>
            <div className="flex items-center gap-4 text-ghost-white">
              <span>{article.author}</span>
              <span>•</span>
              <span>{new Date(article.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <div className="text-muted-foreground whitespace-pre-wrap leading-relaxed">{article.content}</div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
