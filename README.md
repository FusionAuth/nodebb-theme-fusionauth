# FusionAuth Theme for NodeBB

This is the theme for the FusionAuth community forums: https://fusionauth.io/community/forum/

Version 3 of the theme targets NodeBB 4.16 and later 4.x releases. Use version 2 for NodeBB 3.x.

## Theme update

The theme is here: https://github.com/FusionAuth/nodebb-theme-fusionauth/

Here's theming docs: https://docs.nodebb.org/development/themes/

If you want to change the theme:

* make changes to the repo, including bumping the version
* push changes to main
* publish a GitHub release with a tag pointing to the version commit; the Publish to NPM workflow publishes the theme using the repository's `NPM_TOKEN` secret
* submit a support ticket with nodebb telling them the theme version we want to upgrade to
* wait a few days

To publish an existing release that did not trigger the workflow, open GitHub's
**Actions > Publish to NPM > Run workflow**, select `main`, and enter the release
tag (for example, `3.0.0`). The manual trigger must first be merged into `main`.
Both jobs check out that tag. The token must have permission to publish the
package, and the package version must not already exist on npm.

### Credits

Material theme by [pichalite](https://github.com/pichalite).
