# Salon template

A static, one-page Next.js salon website. The supplied business, contact details, prices, imagery and testimonials are examples, not real salon information.

## Create a salon version

1. Edit `config/salon.ts`. Replace the identity, all copy, theme colours and font stacks, contact details, address, opening hours, links, images, services, packages, reviews and SEO fields. Use genuine reviews only, with permission. Remove the sample notice once every example has been replaced.
2. Set `logoImage` to an image URL or a path in `public/`; leave it empty for a text logo. The favicon uses the logo image, or a generated initial when no logo is provided.
3. Use absolute, publicly accessible URLs for `seo.url` and `seo.socialImage`. Set `contact.mapEmbedUrl` to an embeddable map URL to show a map; the directions link works independently. Use a WhatsApp number in international format without `+` or spaces. Replace the example phone number before publishing.
4. Toggle sections in `sections`. Empty services, packages, gallery, reviews and marquee data hide their corresponding sections. Keep the booking section enabled to show the request form; if there are no services, visitors can type one.
5. Run `npm install`, `npm run dev`, and visit `http://localhost:3000`. Run `npm run build` to generate the static site in `out/`, then deploy that directory to static hosting. Rebuild whenever the config changes.

Images in the sample use size-limited Unsplash URLs. For production, use appropriately licensed, compressed images sized for their display, with meaningful alt text. Static export does not run Next.js's image optimizer. The booking form opens WhatsApp with a prefilled request; the salon must confirm each booking. No data is sent to a backend.

The template is designed with mobile performance and accessibility in mind, but Lighthouse scores depend on the final images, content, network and hosting. Measure your deployed version.
