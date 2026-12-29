.PHONY: check

# The one check command. It installs the packages named in package-lock.json,
# runs the linter without auto-fix, runs the tests, and makes the production
# build in dist/. It does not deploy and needs no cloud credentials.
# The only network use is npm downloading the packages.
check:
	npm ci
	npm run lint -- --no-fix
	npm test
	npm run build
