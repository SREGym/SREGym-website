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

Palo Alto Networks uses the SVG from its official blog. Its orange symbol stays
the same in both themes, while the dark variant uses light lettering.

StackGen uses the SVG from its official header and footer. The dark variant
preserves the original cream and white fills; the light variant uses dark fills
with the same paths. Both companies' PNGs are copied from the SREGym README assets.

Red Hat uses the standard and reverse-color horizontal logos from its brand
standards page. The saved SVGs omit the example's background rectangle and trim
the outer canvas, preserving all logo paths and colors, including the black hat
band. Both PNGs are copied from the SREGym README assets.

TalkOps uses its official header logo. `source/talkops-original.svg` preserves the
download; `source/talkops.svg` outlines its Inter lettering so rendering does not
depend on installed fonts. The blue and green symbol stays the same in both
themes, while the light variant uses dark lettering. Both PNGs are copied from
the SREGym README assets.

Seylo uses the official horizontal light and dark lockups from its website,
including their original wordmark paths and navy, white, and mint colors.

EnterpriseFlow combines its official EF pixel-key symbol with the header's
wordmark styling. The lettering is outlined using the native macOS system font
at weight 750 with the header's tracking. The blue symbol stays the same in both
themes, while the light version uses dark lettering and a dark E. Both companies'
PNGs are copied from the SREGym README assets.

Splunk uses the official "Splunk by Cisco" wordmark from its website header.
Its original paths are preserved, with dark lettering for light backgrounds and
light lettering for dark backgrounds. Both PNGs are copied from the SREGym
README assets.

HolmesGPT uses the CNCF artwork repository's color and white horizontal logos.
ClickHouse uses the black and white wordmarks from its official logo download.
The PNGs are copied from the SREGym README assets.

When updating the logo wall, copy both theme variants and update the organization
list, links, display heights, and native image dimensions in
`app/(home)/components/organizations.json` to match the SREGym README.
Set an organization's optional `file` field when its asset filename differs
from its ID.
Set `category` to `company`, `project`, or `university`. Companies and projects
appear together, followed by universities.
Desktop rows follow the README, with up to five logos per row. Logos use
their own widths, with gaps between them instead of fixed-width cells.
On wider screens, logos and gaps scale together to fill more of the page.
Use plain local asset paths. The deployed Amplify image optimizer fails to load
local image URLs with query parameters. If cache busting is needed, rename the
asset files instead.
