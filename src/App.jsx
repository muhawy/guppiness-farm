import { useEffect, useState } from 'react'
import guppy1 from './assets/guppy-1.webp'
import guppy2 from './assets/guppy-2.webp'
import guppy3 from './assets/guppy-3.webp'
import guppy4 from './assets/guppy-4.webp'
import guppy5 from './assets/guppy-5.webp'
import guppy6 from './assets/guppy-6.webp'
import guppy7 from './assets/guppy-7.webp'
import blogContent from './content/blog-content.json'
import BlogPage from './pages/BlogPage'
import BlogDetailPage from './pages/BlogDetailPage'
import HomePage from './pages/HomePage'

const guppyImages = [guppy1, guppy2, guppy3, guppy4, guppy5, guppy6, guppy7]
const blogImageMap = { guppy1, guppy2, guppy3, guppy4, guppy5, guppy6, guppy7 }

const blogPageContent = blogContent.pageContent
const blogPosts = blogContent.posts.map((post) => ({
  ...post,
  image: blogImageMap[post.imageKey] ?? guppy1,
}))

function parseRoute(pathname) {
  if (pathname === '/blog') return { page: 'blog-list', slug: null }
  const detailMatch = pathname.match(/^\/blog\/([^/]+)\/?$/)
  if (detailMatch) return { page: 'blog-detail', slug: detailMatch[1] }
  return { page: 'home', slug: null }
}

function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem('guppiness_lang') || 'id')
  const [route, setRoute] = useState(() => parseRoute(window.location.pathname))
  const [randomImages] = useState(() => [...guppyImages].sort(() => Math.random() - 0.5).slice(0, 3))

  useEffect(() => {
    localStorage.setItem('guppiness_lang', language)
  }, [language])

  useEffect(() => {
    const upsertMeta = (name, value, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name'
      const selector = `meta[${attr}="${name}"]`
      let element = document.head.querySelector(selector)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attr, name)
        document.head.appendChild(element)
      }
      element.setAttribute('content', value)
    }

    const pageText = language === 'id'
      ? {
          homeTitle: 'Guppiness Farm - Budidaya Guppy Premium',
          homeDesc:
            'Guppiness Farm menyediakan guppy premium, tips perawatan, dan pengiriman aman untuk hobiis dan toko.',
          blogTitle: 'Blog Guppiness Farm',
          blogDesc: 'Tips budidaya, perawatan, dan update strain guppy terbaru dari Guppiness Farm.',
        }
      : {
          homeTitle: 'Guppiness Farm - Premium Guppy Breeding',
          homeDesc:
            'Guppiness Farm provides premium guppies, care tips, and safe shipping for hobbyists and stores.',
          blogTitle: 'Guppiness Farm Blog',
          blogDesc: 'Farming tips, care guides, and latest guppy strain updates from Guppiness Farm.',
        }

    let title = pageText.homeTitle
    let desc = pageText.homeDesc
    if (route.page === 'blog-list') {
      title = pageText.blogTitle
      desc = pageText.blogDesc
    }
    if (route.page === 'blog-detail') {
      const post = blogPosts.find((item) => item.slug === route.slug)
      if (post) {
        title = `${post[language].title} | Guppiness Farm`
        desc = post[language].excerpt
      }
    }

    document.title = title
    upsertMeta('description', desc)
    upsertMeta('og:title', title, true)
    upsertMeta('og:description', desc, true)
    upsertMeta('og:type', 'website', true)
    upsertMeta('twitter:card', 'summary_large_image')
    upsertMeta('twitter:title', title)
    upsertMeta('twitter:description', desc)
  }, [route, language])

  useEffect(() => {
    const handlePopState = () => setRoute(parseRoute(window.location.pathname))
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const onNavigate = (path) => {
    if (path !== window.location.pathname) window.history.pushState({}, '', path)
    setRoute(parseRoute(path))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (route.page === 'blog-list') {
    return (
      <BlogPage
        language={language}
        setLanguage={setLanguage}
        onNavigate={onNavigate}
        randomImages={randomImages}
        blogPageContent={blogPageContent}
        blogPosts={blogPosts}
      />
    )
  }

  if (route.page === 'blog-detail') {
    return (
      <BlogDetailPage
        language={language}
        setLanguage={setLanguage}
        onNavigate={onNavigate}
        slug={route.slug}
        blogPageContent={blogPageContent}
        blogPosts={blogPosts}
      />
    )
  }

  return (
    <HomePage
      language={language}
      setLanguage={setLanguage}
      randomImages={randomImages}
      onNavigate={onNavigate}
    />
  )
}

export default App
