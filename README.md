# ReacticCards

**ReacticCards** is a lightweight React component that adds interactive 3D motion and flipping effects to your UI cards.  
It reacts to mouse movement by creating a smooth perspective tilt, and can also be flipped by clicking and dragging.

## 🚀 Installation

```bash
npm install reactic-cards
```


## 🧩 Usage

```jsx
import { Card } from "reactic-cards";

function App() {
  return (
    <Card
      width="300px"
      height="400px"
      styles={{ background: "#eee", borderRadius: "10px" }}
      flip={true}
    >
      <div className="front">
        <h2>Hello!</h2>
        <p>This card reacts to your mouse and can flip on drag.</p>
      </div>

      <div className="back">
        <h2>Back side</h2>
        <p>You can place any content here.</p>
      </div>
    </Card>
  );
}

export default App;
```

## ⚙️ Props

| Prop | Type | Default | Description |
|------|------|----------|-------------|
| `children` | `ReactNode` | — | Content inside the card. |
| `styles` | `object` | `{}` | Inline styles applied to the card. |
| `className` | `string` | `""` | Custom class for styling. |
| `width` | `string` | `"` | Card width. |
| `height` | `string` | `""` | Card height. |
| `flip` | `boolean` | `true` | Enables or disables the flip-on-drag effect. |

---

## 🪄 Features

- Smooth **3D perspective** motion based on cursor position  
- **Flip effect** when clicked and dragged  
- Customizable **size**, **styles**, and **className**  
- Lightweight and easy to integrate in any React project

---

## 📜 License

MIT © 2025 Pablo Martin - Kanse

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

