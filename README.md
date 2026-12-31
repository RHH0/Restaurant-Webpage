# Restaurant Website

A static restaurant website built using [Eleventy (11ty)](https://www.11ty.dev/), Nunjucks, HTML, CSS and JavaScript.

The website is hosted on [Netlify](https://www.netlify.com/) and uses [Decap CMS](https://decapcms.org/) to allow authorised users to manage website content without directly editing the source code.

## Live Website

The website can be accessed at:

**[https://restaurant-test-1.netlify.app/](https://restaurant-test-1.netlify.app/)**

## Content Management System

The website uses Decap CMS to manage website content.

The CMS administration interface is available at:

**[https://restaurant-test-1.netlify.app/admin/#/](https://restaurant-test-1.netlify.app/admin/#/)**

Authorised users can use the CMS to manage:

- Website pages and text content.
- Images and media.
- Other configurable website content.

### CMS User Access

CMS access is managed through Netlify Identity.

New CMS administrators are invited by email through the Netlify Identity settings.

The invitation process works as follows:

1. An administrator sends an invitation to the new user through Netlify Identity.
2. The user receives an invitation email.
3. The user follows the invitation link to activate their account.
4. Once authenticated, the user can access the CMS administration interface.

### Email Templates

Custom email templates are stored in:

`/admin/email-templates/`

These templates are used for CMS-related email communications and can be customised to match the restaurant's branding.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML | Website markup |
| CSS | Website styling |
| JavaScript | Website functionality |
| Eleventy (11ty) | Static site generator |
| Nunjucks | Templating language |
| Decap CMS | Website content management |
| Netlify | Website hosting and deployment |
| Netlify Identity | CMS user authentication |

## Hosting and Deployment

The website is hosted on Netlify and connected to this GitHub repository.

The deployment workflow is based on Git integration:

1. The website source code is maintained in a GitHub repository.
2. The GitHub repository is connected to a Netlify site.
3. Netlify builds and deploys the website using the configured build settings.
4. Changes pushed to the connected GitHub branch trigger a new deployment.

## Local Development

The project uses Eleventy to generate the static website.

To work with the project locally, Node.js and npm are generally required.

The following commands are typical for an Eleventy project:

**Install dependencies**

```bash
npm install
```

**Build the website**

```bash
npx @11ty/eleventy
```

**Run a local development server**

```bash
npx @11ty/eleventy --serve
```

## Image Assets and Design Resources

The website uses images and design resources from external sources.

### Photography

Restaurant and food photography is sourced from [Unsplash](https://images.unsplash.com/).

### Logo Placeholder

The website uses logo placeholder graphics from [Logoipsum](https://logoipsum.com/).

### Restaurant Menu Design

The restaurant menu design is based on a free vector template from Magnific:

[Engraving Hand Drawn Rustic Vertical Restaurant Menu Template](https://www.magnific.com/free-vector/engraving-hand-drawn-rustic-vertical-restaurant-menu-template_14351508.htm)
