.PHONY: install build build-static build-standalone functions-install functions-build secrets-set service-account-secret deploy-static deploy-standalone deploy-all deploy

install:
	npm install

build: build-static

# Static asset hosting build. Dynamic Next.js routes require the standalone target.
build-static:
	NEXT_DEPLOY_MODE=standalone npm run build

build-standalone:
	NEXT_DEPLOY_MODE=standalone npm run build

functions-install:
	npm --prefix functions install

# Upload only the local service account secret; no credential contents are printed.
service-account-secret:
	@firebase functions:secrets:set APP_SERVICE_ACCOUNT_JSON < "$(CURDIR)/orang-gabut-5d88e-firebase-adminsdk-fbsvc-81f7917664.json"

secrets-set: service-account-secret

functions-build: build-standalone
	npm --prefix functions run build

# Publishes the static asset bundle first. Dynamic routes are served by the Function below.
deploy-static: build-static
	@rm -rf out
	@mkdir -p out
	@if [ -d .next/static ]; then cp -R .next/static out/_next; fi
	@if [ -d public ]; then cp -R public/. out/; fi
	firebase deploy --only hosting:static

# Builds and deploys the complete Next.js server and its Hosting rewrite.
deploy-standalone: functions-install functions-build
	firebase deploy --only functions,hosting:standalone

deploy-all: deploy-static deploy-standalone

deploy: deploy-all
