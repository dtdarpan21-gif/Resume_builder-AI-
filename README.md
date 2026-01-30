# Lakhnipro: Professional Resume Optimization Platform

A comprehensive full-stack platform for building and optimizing professional resumes with smart analysis and real-time previews.

## 🚀 Key Features

- **Smart Content Analysis**: Get intelligent resume improvements using advanced analysis engines
- **6 Professional Templates**: Modern, Classic, Minimal, Creative, Tech, and Executive designs
- **Light/Dark Mode**: Seamless theme switching with system preference detection
- **Real-time Preview**: See changes instantly as you edit
- **PDF Export**: Download your resume as a professional, ATS-ready PDF
- **ATS Optimization**: Technical analysis to ensure compatibility with Applicant Tracking Systems.

## 🛠️ Tech Stack

- **Frontend**: React.js, Next.js 16, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **AI APIs**: Hugging Face Inference API, OpenRouter API
- **Theme**: next-themes for light/dark mode
- **PDF Generation**: html2pdf.js

## 📋 Prerequisites

- Node.js 18+ and npm/pnpm
- Python 3.8+ (for virtual environment)
- Hugging Face API key
- OpenRouter API key

## 🔧 Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Run the setup script (Windows)
setup.bat

# Or manually:
python -m venv venv
call venv\Scripts\activate.bat
npm install
```

### 2. Configure API Keys

Create `.env.local` file in the root directory:

```env
# AI API Configuration
HUGGINGFACE_API_KEY=your_huggingface_api_key_here
OPENROUTER_API_KEY=your_openrouter_api_key_here

# API URLs (default values)
HUGGINGFACE_API_URL=https://api-inference.huggingface.co/models
OPENROUTER_API_URL=https://openrouter.ai/api/v1

# Default Models
HUGGINGFACE_MODEL=microsoft/DialoGPT-medium
OPENROUTER_MODEL=anthropic/claude-3-haiku
```

### 3. Get API Keys

**Hugging Face:**
1. Go to [Hugging Face Settings](https://huggingface.co/settings/tokens)
2. Create a new token with "Read" permissions
3. Copy the token to your `.env.local` file

**OpenRouter:**
1. Go to [OpenRouter Keys](https://openrouter.ai/keys)
2. Create a new API key
3. Copy the key to your `.env.local` file

### 4. Run the Application

```bash
# Use the run script (Windows)
run.bat

# Or manually:
call venv\Scripts\activate.bat
npm run dev
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
RESUME/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── resume/            # Resume pages
│   └── ai-suggestions/    # AI suggestions page
├── components/            # React components
│   ├── ai/               # AI-related components
│   ├── auth/             # Authentication forms
│   ├── resume/           # Resume form components
│   └── ui/               # UI components (Radix)
├── lib/                  # Utility libraries
│   ├── ai-services.ts    # AI API integrations
│   ├── resume-templates.ts # Template definitions
│   └── utils.ts          # Helper functions
├── contexts/             # React contexts
├── hooks/                # Custom hooks
└── public/               # Static assets
```

## 🎨 Available Templates

1. **Modern Professional** - Clean design with accent colors
2. **Classic Professional** - Traditional corporate layout
3. **Minimal Clean** - Simple and elegant with white space
4. **Creative Designer** - Bold and colorful for creatives
5. **Tech Professional** - Code-like elements for developers
6. **Executive Premium** - Sophisticated design for senior roles

## 🧠 Intelligent Analysis Engine

### Structural Analysis
- Uses advanced inference models for deep content evaluation
- Provides actionable suggestions for professional language enhancement

### Strategic Optimization
- Advanced resume analysis and optimization patterns
- Specific guidance for ATS compatibility

## 🌙 Theme Support

- **Light Mode**: Clean, professional appearance
- **Dark Mode**: Easy on the eyes for extended use
- **System Mode**: Automatically matches OS preference
- Smooth transitions between themes

## 📱 Responsive Design

- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interface
- Accessible components

## 🔒 Privacy & Security

- API keys stored securely in environment variables
- No resume data stored on external servers
- Local storage for user preferences
- HTTPS recommended for production

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
- Netlify: Add build command `npm run build`
- Railway: Configure environment variables
- Self-hosted: Use `npm run build` and `npm start`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

**API Key Errors:**
- Verify keys are correctly set in `.env.local`
- Check API key permissions and quotas
- Ensure no extra spaces in environment variables

**Build Errors:**
- Run `npm install` to update dependencies
- Clear Next.js cache: `rm -rf .next`
- Check Node.js version compatibility

**Theme Issues:**
- Clear browser cache and localStorage
- Check if `next-themes` is properly configured
- Verify Tailwind CSS dark mode classes

### Getting Help

- Check the [Issues](https://github.com/your-repo/issues) page
- Review API documentation for Hugging Face and OpenRouter
- Ensure all dependencies are up to date

## 🎯 Future Roadmap

- [ ] Support for additional document analysis models
- [ ] Expanded professional template library
- [ ] Real-time document collaboration
- [ ] Comprehensive career analytics dashboard
- [ ] Automated job board integration
- [ ] Native mobile application (iOS/Android)

---

**Built with ❤️ using React.js, Next.js, and modern analysis engines**