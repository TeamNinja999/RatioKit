# <img src="icon.svg" width="38" alt=""> RatioKit

**[Open the live calculator ↗](https://teamninja999.github.io/RatioKit/)** · [Download ZIP](https://github.com/TeamNinja999/RatioKit/archive/refs/heads/main.zip) · [MIT](LICENSE)

Calculate new pixel dimensions while keeping the original proportions. No uploads, accounts or dependencies.

[![RatioKit calculating 1280 × 720 from 1920 × 1080](screen.png)](https://teamninja999.github.io/RatioKit/)

## Try it

1. Enter the original width and height, or select a preset. **Swap** changes orientation.
2. Edit either target dimension. The other updates to the nearest whole pixel. For example, a 1920 × 1080 image at 800 pixels wide becomes 800 × 450.
3. Check the live proportions and scale, then select **Copy dimensions** to paste the result into your design notes.

The preview shows the original ratio. A rounded pixel size can differ slightly. Each dimension must be between 1 and 99,999 pixels. RatioKit calculates dimensions only. Use your image editor to resize the actual file.

## Run offline

Extract the ZIP and open `index.html` in a modern browser. The interface lives in `index.html` and `style.css`. The calculation and preview logic are in [app.js](app.js).
