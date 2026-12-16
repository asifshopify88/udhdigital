# UDH Digital Website

Official website of **UDH Digital**, a digital services agency based in Bahawalpur, Pakistan. The website presents the agency's Shopify development, website development, e-commerce and search engine optimization services, along with its portfolio, blog content and contact information.

**Live website:** https://udhdigital.com/  
**Repository:** https://github.com/asifshopify88/udhdigital  
**Primary domain:** `udhdigital.com`

## Website Overview

The website is a lightweight, static website built with HTML, CSS and vanilla JavaScript. It does not currently use a frontend framework, package manager or build process. It is published through GitHub Pages and uses a custom domain.

### Main services

- **Shopify Development:** Shopify store design and development, redesigns, theme customization, custom Liquid coding, custom sections and templates, app integrations, troubleshooting, SEO and performance improvements.
- **Web Development:** Business and corporate websites, e-commerce websites, custom websites, WordPress websites, landing pages, portfolio websites, responsive design, redesigns and maintenance.
- **SEO Services:** Technical SEO, on-page and off-page SEO, keyword research, SEO audits, local and e-commerce SEO, content optimization, link-building strategy, speed optimization and structured data.

### Service coverage

UDH Digital serves businesses in Uch Sharif, Bahawalpur and surrounding areas in Punjab, Pakistan, as well as clients across Pakistan, the United States and worldwide.

## Repository Structure

```text
udhdigital/
├── CNAME
├── index.html
├── style.css
├── script.js
├── portfolio.html
├── portfolio.css
├── portfolio.js
├── blogs.html
├── blogs.css
├── blog-post.css
├── blogs/
│   └── how-to-start-ecommerce-business-2026/
│       └── index.html
├── shopify-development.html
├── web-development.html
├── seo-services.html
├── shopify-developer-bahawalpur.html
├── udh-logo.webp
├── skinatona-portfolio.png
├── seawrightstudios-portfolio.png
├── luxuryguilt-portfolio.png
├── og-image.jpeg
├── robots.txt
├── sitemap.xml
└── llms.txt
```

## Important Files and Folders

| File or folder | Purpose |
|---|---|
| `index.html` | Homepage, main navigation, service summaries, agency information, contact section and organization structured data. |
| `style.css` | Main site-wide styling, layout, responsive behavior and shared components. |
| `script.js` | Shared JavaScript interactions used by the website. |
| `portfolio.html` | Portfolio page showing selected project work. |
| `portfolio.css` | Styling for the portfolio page. |
| `portfolio.js` | Portfolio page interactions and behavior. |
| `blogs.html` | Blog listing page. |
| `blogs.css` | Styling for the blog listing page. |
| `blog-post.css` | Styles used by the individual blog article. |
| `blogs/` | Folder containing individual blog articles. |
| `blogs/how-to-start-ecommerce-business-2026/index.html` | Published article about starting an e-commerce business in 2026. |
| `shopify-development.html` | Detailed Shopify development service page. |
| `web-development.html` | Detailed website development service page. |
| `seo-services.html` | Detailed SEO services page. |
| `shopify-developer-bahawalpur.html` | Location-focused service landing page for Bahawalpur. |
| `udh-logo.webp` | Website logo and favicon asset. |
| `*-portfolio.png` | Portfolio image assets for selected projects. |
| `og-image.jpeg` | Social sharing image asset currently present in the repository. |
| `CNAME` | Custom domain configuration for GitHub Pages (`udhdigital.com`). |
| `robots.txt` | Crawler access instructions and sitemap reference. |
| `sitemap.xml` | XML sitemap listing the website's key public URLs. |
| `llms.txt` | Website and service information formatted as guidance for AI systems and language-model crawlers. |

## Technology and External Resources

- HTML5 for page structure and content.
- CSS3 for styling and responsive layouts.
- Vanilla JavaScript for interactive behavior.
- Google Fonts (Inter) for typography, loaded from Google's CDN.
- Font Awesome 6.5.2 for icons, loaded from cdnjs.
- GitHub Pages for static website hosting.
- `udhdigital.com` as the configured custom domain.

There is no current Node.js, npm, bundler or framework setup in the repository. The site is served as static files.

## Local Preview

You can preview the website locally by opening `index.html` in a browser. For a more reliable local development workflow, run a simple local HTTP server from the repository root, then open the local address shown by that server.

For example, if Python is installed:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000/
```

## Deployment

The repository is configured for GitHub Pages with the custom domain `udhdigital.com` through the root-level `CNAME` file.

Typical update workflow:

1. Make the required changes to the relevant HTML, CSS, JavaScript or asset files.
2. Keep internal links and asset paths consistent with the existing site structure.
3. Test the affected pages on desktop and mobile screen sizes.
4. Commit and push the changes to the branch configured for GitHub Pages.
5. Allow GitHub Pages to publish the update, then verify the live page at https://udhdigital.com/.

## SEO and Website Discovery

The repository includes several files that support search engine and AI-system discovery:

- **Canonical URLs and metadata:** Page-level titles, descriptions and canonical URLs are included in the HTML pages.
- **Structured data:** Organization and service-related JSON-LD structured data is included on relevant pages.
- **Open Graph and Twitter metadata:** The homepage includes social sharing metadata. Keep its image URL and the actual image filename in sync.
- **`robots.txt`:** Allows general crawling and points crawlers to the XML sitemap.
- **`sitemap.xml`:** Lists the main pages and the published blog article. Update it when important public URLs are added, removed or changed.
- **`llms.txt`:** Summarizes UDH Digital, its services, locations, portfolio and published resources for AI systems.

After adding a new public page or blog post, check its title, meta description, canonical URL, internal links and indexability. Add the URL to `sitemap.xml` when appropriate and update `llms.txt` if it materially changes the published business or service information.

## Adding a Blog Post

1. Create a folder under `blogs/` using a clear, lowercase, hyphen-separated URL slug.
2. Add the article's `index.html` file inside that folder.
3. Link the article from `blogs.html` so visitors can find it from the blog listing.
4. Use the existing blog article as a reference for page structure and shared styles.
5. Add the article URL to `sitemap.xml` and update `llms.txt` when appropriate.
6. Test the article, navigation, mobile layout and metadata before publishing.

## Contact

- **Website:** https://udhdigital.com/
- **Email:** udhdigitalhub@gmail.com
- **WhatsApp:** https://wa.me/923027358710
- **Location:** Bahawalpur, Pakistan

---

© UDH Digital. All rights reserved.
