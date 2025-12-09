# Angular Forms & Validations Workshop

A comprehensive Slidev presentation for teaching Angular Forms & Validations with live code examples.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The presentation will open at `http://localhost:3030`

## 📖 Usage

### Development Mode

```bash
npm run dev
```

- Opens live preview at `http://localhost:3030`
- Auto-reloads on file changes
- Navigate with arrow keys
- Press `F` for fullscreen
- Press `S` for presenter mode

### Build for Production

```bash
npm run build
```

Creates a static site in `dist/` directory.

### Export to PDF

```bash
npm run export
```

Creates `slides.pdf` file.

## 🎯 Features

- ✅ Comprehensive Angular Forms & Validations content
- ✅ Dark mode theme
- ✅ Scrollable code blocks
- ✅ Code syntax highlighting
- ✅ Beautiful typography
- ✅ Responsive design
- ✅ PDF export support
- ✅ Presenter mode with speaker notes

## 📝 Customization

### Edit Slides

Edit `slides.md` to customize the content. Slides are separated by `---`.

### Change Theme

Edit the `theme` in the frontmatter of `slides.md` or use Slidev's built-in themes.

### Add More Slides

Add new slides to `slides.md`:

```markdown
---

# Your Slide Title

Your content here...
```

## 🔗 Code Examples

The presentation includes complete code examples embedded directly in the slides. All code examples are shown with syntax highlighting and can be copied directly from the presentation.

## 📚 Slidev Documentation

- [Slidev Docs](https://sli.dev/)
- [Slidev GitHub](https://github.com/slidevjs/slidev)
- [Slidev Themes](https://sli.dev/themes/gallery.html)

## 🎨 Tips for Workshop Delivery

1. **Practice First**: Run through the slides before the workshop
2. **Live Coding**: Use the code templates for interactive demos
3. **Speaker Notes**: Add notes in slides using `<!-- Speaker notes -->`
4. **Time Management**: Each section is designed for ~10-15 minutes
5. **Interactive**: Encourage questions and hands-on coding
6. **Presenter Mode**: Press `S` to open presenter mode with notes
7. **Export PDF**: Use `npm run export` to create PDF handouts

## 📦 Project Structure

```
.
├── slides.md                     # Main presentation file (Slidev format)
├── package.json                  # Dependencies
├── README.md                     # This file
├── ANGULAR_COMPATIBILITY.md     # Angular version compatibility guide
└── setup/                        # Slidev configuration
    └── shiki.ts                  # Shiki syntax highlighter config
```

## 🤝 Contributing

Feel free to fork and customize this presentation for your own workshops!

## 📄 License

MIT
