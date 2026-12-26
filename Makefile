.PHONY: check

# The one check command. It installs the packages named in package-lock.json,
# runs the linter without auto-fix, and makes the production build in dist/.
# There are no tests yet. It does not deploy and needs no cloud credentials.
# The only network use is npm downloading the packages.
check:
	npm ci
	npm run lint -- --no-fix
	npm run build
