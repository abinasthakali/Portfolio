import Navigation from '@/components/navigation'
import About from '@/components/about'

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <Navigation />
      <About />
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Abinas Thakali. All rights reserved.
      </footer>
    </div>
  )
}
