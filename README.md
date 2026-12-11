# Label rounding decoder

What a rounded number on a US nutrition panel can really mean. Pick a line (calories, fat, sodium, sugars, protein…), type the printed amount, and get the range of true values the FDA rounding rules allow, per serving and per container.

Live: https://biomixa.github.io/label-rounding-decoder/

`rounding.js` has the rules from 21 CFR 101.9(c) and a `range(line, printed)` function you can reuse in Node or the browser:

```js
const { range } = require('./rounding.js');
range('sugars', 0);     // [0, 0.5]  -> "0 g" means anything below half a gram
range('calories', 100); // [95, 105]
```

No build step, no tracking. Not legal or nutrition advice. Made by BIOMIXA, Irvine, California. CC BY 4.0.
