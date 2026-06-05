import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

const isProduction = process.env.NODE_ENV === 'production'
const base = isProduction ? '/git101/' : '/'
const siteUrl = 'https://docs.thanachot.xyz/git101/'
const siteDescription =
  'Git101 is a beginner-friendly Git course for Thai learners, with Thai-first lessons, mirrored English explanations, examples, exercises, projects, and Mermaid diagrams.'

const lessons = [
  { text: 'Setup / ติดตั้ง', link: 'setup' },
  { text: 'Basics / พื้นฐาน', link: 'basics' },
  { text: 'Repository / คลังงาน', link: 'repository' },
  { text: 'Staging & Commits', link: 'staging-commits' },
  { text: 'History / ประวัติ', link: 'history' },
  { text: 'Branching / สาขา', link: 'branching' },
  { text: 'Merging / รวมสาขา', link: 'merging' },
  { text: 'Remote / GitHub', link: 'remote' },
  { text: 'Undo / ย้อนกลับ', link: 'undo' },
  { text: 'Collaboration / ทำงานร่วมกัน', link: 'collaboration' },
  { text: 'Projects / โปรเจกต์', link: 'projects' },
  { text: 'Roadmap / แผนเรียน', link: 'roadmap' }
]

function sidebar(prefix: 'th' | 'en') {
  return [
    {
      text: prefix === 'th' ? 'Git101 ภาษาไทย' : 'Git101 English',
      items: [
        { text: prefix === 'th' ? 'เริ่มต้นคอร์ส' : 'Start Here', link: `/${prefix}/` },
        ...lessons.map((lesson) => ({
          text: lesson.text,
          link: `/${prefix}/${lesson.link}`
        }))
      ]
    }
  ]
}

function pagePath(relativePath: string) {
  return relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
}

function pageUrl(relativePath: string) {
  return new URL(pagePath(relativePath), siteUrl).href
}

function pageLang(relativePath: string) {
  return relativePath.startsWith('en/') ? 'en-US' : 'th-TH'
}

export default withMermaid(
  defineConfig({
    base,
    lang: 'th-TH',
    title: 'Git101',
    titleTemplate: ':title | Git101',
    description: siteDescription,
    cleanUrls: true,
    lastUpdated: true,
    head: [
      ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}git-icon.svg` }],
      ['link', { rel: 'apple-touch-icon', href: `${base}git-icon.svg` }],
      ['meta', { name: 'theme-color', content: '#f05133' }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:site_name', content: 'Git101' }],
      ['meta', { property: 'og:image', content: `${siteUrl}og-image.svg` }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:image', content: `${siteUrl}og-image.svg` }]
    ],
    transformPageData(pageData) {
      const canonicalUrl = pageUrl(pageData.relativePath)
      const pageTitle = pageData.frontmatter.title || pageData.title || 'Git101'
      const pageDescription = pageData.frontmatter.description || siteDescription
      const lang = pageLang(pageData.relativePath)

      pageData.frontmatter.lang = lang
      pageData.frontmatter.head ??= []
      pageData.frontmatter.head.push(
        ['link', { rel: 'canonical', href: canonicalUrl }],
        ['meta', { property: 'og:url', content: canonicalUrl }],
        ['meta', { property: 'og:title', content: `${pageTitle} | Git101` }],
        ['meta', { property: 'og:description', content: pageDescription }],
        ['meta', { name: 'twitter:title', content: `${pageTitle} | Git101` }],
        ['meta', { name: 'twitter:description', content: pageDescription }]
      )
    },
    mermaid: {
      theme: 'base',
      flowchart: {
        curve: 'basis',
        padding: 12,
        nodeSpacing: 36,
        rankSpacing: 48,
        useMaxWidth: true
      },
      themeVariables: {
        primaryColor: '#fff1ee',
        primaryTextColor: '#1b1b1f',
        primaryBorderColor: '#f05133',
        lineColor: '#b5361c',
        secondaryColor: '#eef4ff',
        tertiaryColor: '#fff8e1',
        fontFamily: 'Kanit, system-ui, sans-serif',
        fontSize: '18px'
      }
    },
    themeConfig: {
      logo: '/git-icon.svg',
      search: {
        provider: 'local'
      },
      nav: [
        { text: 'Projects', link: '/th/projects' },
        { component: 'LanguageSwitcher' }
      ],
      sidebar: {
        '/th/': sidebar('th'),
        '/en/': sidebar('en')
      },
      outline: {
        level: [2, 3],
        label: 'On this page'
      },
      docFooter: {
        prev: 'Previous',
        next: 'Next'
      },
      footer: {
        message: 'Git101: learn Git step by step.',
        copyright: 'Content by Thanachot P. Built with VitePress and Bun.'
      }
    }
  })
)
