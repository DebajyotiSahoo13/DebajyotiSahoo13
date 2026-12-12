# Website source

This folder contains the personal website for the same repository that holds the GitHub profile README.

- GitHub profile: the root README.md.
- Website source: docs/index.html and assets/.
- Pages URL: https://debajyotisahoo13.github.io/DebajyotiSahoo13/

## Publish

In this repository’s Settings → Pages, choose Deploy from a branch, main, /docs. The .nojekyll file publishes the static HTML directly.

## Preview

From this folder, run python3 -m http.server 8000 and open http://localhost:8000/.

## Maintain

Keep the introduction, research, role titles, citations, and project descriptions aligned with the root README.md. Institutional affiliation belongs within Experience. Google Scholar is the sole scholarly profile directory. The profile photo is a copy of the public GitHub avatar fetched on 12 December 2026; replace assets/profile.png or assets/profile.jpg when changing the avatar, and adjust references if the extension changes.

The downloadable publications.bib must match the inline citations. Metadata was checked against IEEE-deposited Crossref records:

- https://api.crossref.org/works/10.1109/INSTCon69741.2026.11691916
- https://api.crossref.org/works/10.1109/HiPC66333.2025.00018

The account bio and website field are separate GitHub account settings. Set the website field only after the Pages address loads successfully.
