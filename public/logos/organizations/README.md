# Organization logos

Most of these transparent PNGs are copied from the SREGym repository's
[`assets/who-uses`](https://github.com/SREGym/SREGym/tree/main/assets/who-uses)
directory. They are the same light and dark variants used in the
[README logo wall](https://github.com/SREGym/SREGym#who-uses-sregym).

`logo-sources.json` records the upstream sources of the original brand assets.
The website serves the prepared PNGs locally and switches variants with its
existing theme controls. The PNG files are unchanged. The Users page uses the
prepared theme variants at full opacity.

The initial assets and organization list came from SREGym commit
`b723f5407fc399ffe6f0fe06f18a7bdd78e7d2ab`. Display heights follow the README's
relative proportions, enlarged slightly for the dedicated page.

UW's official stacked signatures come from SREGym commit
`274269094bf447f708a21da9e9cae451f2b140d7`. They are served as
`washington-stacked.png` in each theme.

Bluebox's original SVGs were supplied by Simon Ott on November 25, 2026. Its
prepared PNGs are copied unchanged from the SREGym README assets.

LUMS uses the blue header logo and white footer logo from its official website.
Both PNGs are prepared in the SREGym repository and copied here unchanged.

Sphinx's original wordmark is saved as `source/sphinx.svg` from its official
website. The dark PNG preserves its cream fill. The light PNG uses dark lettering
with the same paths.

Harness uses the color wordmark from its header and the white wordmark from its
footer. Both PNGs are copied from the SREGym README assets.

CoreWeave uses the SVG from its official website header. The blue symbol stays
the same in both themes, while the wordmark follows the text color.

MeldHQ combines its official symbol with the header's DM Sans lettering, saved as
SVG paths. The dark version follows the header colors; the light version uses
dark lettering. Both PNGs are copied from the SREGym README assets.

Soongsil University's signature was supplied by the Talos team in
[submission #1265](https://github.com/SREGym/SREGym/issues/1265#issuecomment-7890046042).
The PNGs use matching transparent light and dark signatures from the university's
official website. The supplied original is saved as `source/soongsil-signature.png`.

When updating the logo wall, copy both theme variants and update the organization
list, links, display heights, and native image dimensions in
`app/(home)/components/organizations.json` to match the SREGym README.
Set an organization's optional `file` field when its asset filename differs
from its ID.
Set `category` to `company` or `university`. Companies and universities appear in
separate sections, with companies first.
Desktop rows follow the README: five companies or five universities. Logos use
their own widths, with gaps between them instead of fixed-width cells.
On wider screens, logos and gaps scale together to fill more of the page.
Use plain local asset paths. The deployed Amplify image optimizer fails to load
local image URLs with query parameters. If cache busting is needed, rename the
asset files instead.
