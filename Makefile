include deploy/test/profile.mk deploy/prod/profile.mk

.PHONY: install typecheck build watch package deploy-test deploy-prod

install:
	bun install --frozen-lockfile

typecheck:
	bun run typecheck

build:
	bun run build

watch:
	bun run watch

package:
	bun run package

deploy-test: package
	code --profile "$(TEST_PROFILE)" --install-extension extension.vsix --force

deploy-prod: package
	code --profile "$(PROD_PROFILE)" --install-extension extension.vsix --force
