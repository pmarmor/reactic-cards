# ReacticCards

[![npm version](https://img.shields.io/npm/v/reactic-cards.svg)](https://www.npmjs.com/package/reactic-cards)
[![license](https://img.shields.io/npm/l/reactic-cards.svg)](https://github.com/pmarmor/reactic-cards/blob/main/LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/pmarmor/reactic-cards.svg?style=social)](https://github.com/pmarmor/reactic-cards)

**ReacticCards** is a lightweight React component that adds interactive 3D motion and flipping effects to your UI cards.  
It reacts to mouse movement by creating a smooth perspective tilt, can optionally flip, and supports multiple customization props for depth, direction, and behavior.

---

## 🚀 Installation

```bash
npm install reactic-cards
```

---

## 🧩 Usage

```jsx
import { Card } from "reactic-cards";
import "reactic-cards/dist/index.css";

function App() {
  return (
    <Card
      width="320px"
      height="420px"
      flip={true}
      sink={true}
      perspectiveLevel={4}
      styles={{ background: "#eee" }}
    >
      <div className="front">
        <h2>Hello!</h2>
        <p>This card reacts to your mouse and can flip on click or drag.</p>
      </div>

      <div className="back">
        <h2>Back side</h2>
        <p>You can place any content here — text, images, or components.</p>
      </div>
    </Card>
  );
}

export default App;
```

---

## ⚙️ Props

| Prop | Type | Default | Description |
|------|------|----------|-------------|
| `children` | `ReactNode[2]` | — | Two elements representing the front and back faces of the card. |
| `styles` | `object` | `{}` | Inline styles applied to the card container. |
| `className` | `string` | `""` | Custom class for styling. |
| `width` | `string` | `""` | Sets the card width (e.g. `"300px"`). |
| `height` | `string` | `""` | Sets the card height (e.g. `"400px"`). |
| `flip` | `boolean` | `false` | Enables click/drag flip animation. |
| `sink` | `boolean` | `false` | Adds a sinking animation for additional depth. |
| `reverseOrder` | `boolean` | `false` | Renders the back face before the front. |
| `perspectiveLevel` | `number` | `3` | Controls the intensity of the 3D perspective From 1 to 10|

---

## 🪄 Features

- Smooth **3D perspective** based on cursor position  
- Optional **flip effect** on click or drag  
- **Sinking and inverted tilt** behaviors for dynamic interactions  
- Adjustable **perspective depth** with `perspectiveLevel`  
- Customizable **width**, **height**, **styles**, and **className**  
- Lightweight and framework-agnostic — works in any React project  

---

## 🧱 Example Props Combination

```jsx
<Card
  width="300px"
  height="400px"
  sink={true}
  perspectiveLevel={5}
  reverseOrder={1}
  sink={true}
  flip={false}
>
  <div>
    <h3>Back first</h3>
    <p>This card starts showing its back face and sinks on hover.</p>
  </div>
  <div>
    <h3>Front face</h3>
    <p>Use reverseOrder and sink for unique effects!</p>
  </div>
</Card>
```

---

## 🧾 Changelog

### [0.4.0] - 2025-10-23
This update expands ReacticCards with several new props and internal refinements, offering greater control and flexibility for developers.

#### ✨ New Features
- **`flip`** → enables or disables the flip-on-click feature.  
- **`sink`** → adds a subtle sinking animation for additional depth.  
- **`reverseOrder`** → swaps the rendering order of the front and back faces.  
- **`perspectiveLevel`** → adjusts the depth and intensity of the 3D perspective.  
- **`width`**, **`height`**, **`styles`**, and **`className`** props retained for full customization.

#### 🎨 Improvements
- Renamed all CSS class prefixes from `kanse` → `reactic-cards` for consistent branding and easier integration.  
- Removed rounded borders for a cleaner and more neutral default style.  
- Improved overall 3D rendering smoothness and mouse response.  

#### 🧩 Summary
> More props, finer control, and smoother interaction — ReacticCards now offers deeper customization and a cleaner visual foundation.

---

## 📜 License

MIT © 2025 Pablo Martín

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
