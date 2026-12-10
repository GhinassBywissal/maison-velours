# Customer guide

## Files and local preview

Follow the README to serve this folder with Python. The entry point is `index.html`. The styles and design tokens live in `css/site.css`. The `js/` directory contains the editable config, Canvas sequence, audio fade controller and UI bindings. Animation assets are in `assets/frames/` and the optional ambient loop is in `assets/audio/`.

## Brand and product

Edit `js/config.js` for the brand, product name, description, final still alt text and purchase URL. With an empty purchase URL the final hero button reveals the product area. Add a product URL to enable outbound shopping links. Update the default HTML title, meta description, labels, footer credit and static text in `index.html` so the first paint and the fallback reflect your changes.

Edit the custom properties at the top of `css/site.css` for palette, type stacks and spacing. For custom fonts, add appropriately licensed WOFF2 files and the corresponding font-face declarations. The shipped version uses device fonts.

## Replace the sequence

1. Export a static-camera clip as sequential still images with identical dimensions and color treatment. Compress the stills for the web.
2. Copy the stills into `assets/frames/`. Number them from 001 to the final frame. Remove older files after confirming the replacement works.
3. In `js/config.js`, set `frames`, `width`, `height` and the `frameUrl` naming pattern. Set the opening image and its preload link, final image, image dimensions and Canvas dimensions in `index.html` for the static fallback.
4. Edit the ordered `chapters` entries. Start the first chapter at 0. Each subsequent `at` value represents a fraction of the sequence from 0 to 1. Set `travel` to a smaller value for faster scrubbing or a larger value for a slower reveal.
5. Review both directions at desktop and mobile sizes. Adjust `object-position` and gradients in CSS to frame the subject and blend the image edges. The stage keeps the same crop throughout playback.

## Ambient audio

Replace the MP3 and point `audio.src` at the new file. Set it to an empty string to hide the sound control. Set `volume` between 0 and 1 and `fadeMs` in milliseconds. Audio starts after the visitor opts in. For an especially smooth loop, export audio with matching start and end levels.

## Compatibility and troubleshooting

Use modern browsers that support Canvas 2D, JavaScript modules, sticky positioning, Web Audio and small viewport units. Reduced-motion mode displays a static opening still and the product still. If the animation falls back to a poster, check the network panel for missing opening/key frames, case-sensitive filenames and mismatched format extensions. If module requests fail, use the local HTTP server and check the folder you are serving. If audio fails, confirm that the configured source plays directly and retry the toggle with a deliberate click.

Use the README to deploy on GitHub Pages or Vercel. On GitHub Pages, visit the project subpath after deployment and make sure the first still, final still, modules and audio all load. Keep custom assets and their notices together, and confirm commercial redistribution rights before selling a customized template.
