# Nabd | نَبض

Original source commit `1088304cbe5c46682d183564eec5b17e73ed36c5`

## Run locally

1. Extract the ZIP. Open a terminal in the folder containing this README and dist.
2. With Python 3.7 or newer, run the command for your system.

macOS / Linux

    python3 -m http.server 8011 --bind 127.0.0.1 --directory dist

Windows

    py -3 -m http.server 8011 --bind 127.0.0.1 --directory dist

3. Open http://127.0.0.1:8011/ in a modern browser. Stop the server with Ctrl+C.

## Edit

This is a static site. No package installation, build, API key or database is required. Python only serves the files. Save changes and refresh the browser.

- dist/index.html contains the page shell and base styles.
- dist/theme.css supplies the visual theme.
- dist/data.js contains the learning content. Preserve card order to keep existing progress aligned.
- dist/app.js renders the interface and schedules reviews.
- dist/cover.webp is the original site image.
- .openai/hosting.json is the original Sites configuration. It is ignored locally.

Progress is stored in browser localStorage for the current origin. The local copy starts separately from the live site. External medical reference links need internet access.
