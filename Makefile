.PHONY: setup web-dev web-build web-preview

setup:  ## Install dependencies
	npm install

web-dev:  ## Run the Vite dev server
	npm run dev

web-build:  ## Production build + copy index.html to 404.html for SPA routing
	npm run build

web-preview:  ## Preview the production build locally
	npm run preview
