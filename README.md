# __TITLE__

Replace this paragraph with one to three sentences on what the module does and who it's for. The site shows this first paragraph on the module's Arcane Library card.

## Install

In Foundry, open **Add-on Modules → Install Module** and paste this manifest URL:

```
https://github.com/__OWNER__/__REPO__/releases/latest/download/module.json
```

## How to use it

Describe the steps a GM or player takes, with a screenshot or a short video if you have one.

## Compatibility

- **Foundry VTT:** see `compatibility` in `module.json`.
- **Game systems:** see `relationships.systems` in `module.json`.
- **Required modules:** none yet.

## License

Not chosen yet. To add one on GitHub: **Add file → Create new file**, name it `LICENSE`, then **Choose a license template**.

---

## Using this template (delete this section when you're done)

1. **Create the repo** with **Use this template**. On the first push, the *Site check* workflow fills in the repo name everywhere it says `__TITLE__`, `__ID__` or `__REPO__`.
2. **Write the first paragraph** above, and add an **About description** (gear next to About on the repo page). The site uses both.
3. **Check `portal.yml`.** It decides how the site shows the module.
4. **In `module.json`**, set `description`, `compatibility` (Foundry versions) and `relationships` (game systems, required modules).
5. **Release:** publish a GitHub release tagged like `v0.1.0`. The *Release* workflow stamps the version, zips the module, and attaches `module.json` and `module.zip`.
6. **Make the repo public** when it's ready to appear on the site.
7. **Optional, for instant site updates:** add a repository secret named `PORTAL_DISPATCH_TOKEN`. It should hold a fine-grained token with access to **DeveloperWebpage only** and **Contents: read and write**. Without it, the site picks up changes on its nightly run.

Each push runs *Site check*. Open the run's summary to see anything the site still needs.
