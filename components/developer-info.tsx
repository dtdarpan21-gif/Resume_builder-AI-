import { User, GraduationCap, Building2 } from "lucide-react"

export function DeveloperInfo() {
  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur-sm mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center justify-center space-y-4">
          {/* Developer Info Header */}
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <User className="w-4 h-4" />
            <span>Developer Information</span>
          </div>

          {/* Developer Details */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-sm">
            {/* Name */}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="font-semibold text-foreground">Darpan Thakur</span>
            </div>

            {/* Branch */}
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Computer Science Engineering</span>
            </div>

            {/* College */}
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Yeshwantrao Chavhan College of Engineering, Nagpur</span>
            </div>
          </div>

          {/* Divider for mobile */}
          <div className="w-full max-w-md border-t border-border/50 md:hidden"></div>

          <div className="text-xs text-muted-foreground/70 text-center">
            Built with ❤️ using React.js, Next.js & Intelligent Analysis Engines
          </div>
        </div>
      </div>
    </footer>
  )
}