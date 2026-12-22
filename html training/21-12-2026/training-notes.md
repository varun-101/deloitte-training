# HTML, CSS, and JavaScript training notes

## CSS

Styles control the appearance and layout of HTML pages.

### Ways to apply styles

1. **Inline styles** use the element's `style` attribute. The declaration applies to that element and is written separately for each element that needs it.
2. **Internal styles**, also called embedded styles, use a `<style>` element in `<head>`. Selectors let you reuse those styles within the page.
3. **External styles** go in a separate `.css` file. Use `<link rel="stylesheet" href="ext.css">` to load the stylesheet from any page that needs it.

### Selectors

Selectors choose the elements that receive a style. They can also target nested elements.

- Class selector `.` matches elements with a class.
- ID selector `#` matches an element with an ID.
- Universal selector `*` matches every element.

### Inheritance

- Properties inherited by default include `color`, `font-family`, `font-size`, `font-weight`, and `text-align`.
- Properties with no default inheritance include `margin`, `background-color`, `padding`, `height`, `width`, and `border`.

### Layout

Layout is the arrangement of HTML elements on a page.

- **Flexbox** is one-dimensional and arranges items along a row or column.
- **Grid** is two-dimensional and arranges items in rows and columns.

## JavaScript

### Arrays

Suppose five schools have ten students each. Each student has a name and a score.

- With separate variables, each school needs ten name variables and ten score variables. Across all five schools that is 100 variables.
- With two arrays per school, one for names and one for scores, the five schools need ten array variables.
- Array indexes start at `0`. For a nonempty array, the last index is `array.length - 1`.

### Variable declarations

- **`var`** is function-scoped when declared inside a function. It existed before ES6. Redeclaration with `var` in the same scope and reassignment are allowed. Before its declaration runs, its value is `undefined`.
- **`let`** is block-scoped and was introduced in ES6 (2015). Reassignment is allowed. Redeclaration in the same scope causes a `SyntaxError`, and accessing it before initialization causes a `ReferenceError`.
- **`const`** is also block-scoped and was introduced in ES6. It requires an initializer. The binding keeps its initial value, and a second declaration in the same scope causes a `SyntaxError`.

`var` redeclaration:

    var age = 23;
    var age = 24;

`let` reassignment, as a separate example:

    let age = 23;
    age = 24;

### Loops

- **`do...while`** checks the condition at the end, so the body runs at least once.
- **`while`** checks the condition at the beginning, so the body can run zero times.
- **`for`** groups initialization, the condition, and the update in one header. Initialization sets the starting value, the condition controls when the loop stops, and the update advances to the next step, often by incrementing or decrementing a counter.

### Conditional constructs

1. Simple `if`
2. `if...else`
3. `if...else if` ladder
4. Nested `if...else`

In the nested candidate-selection example, a candidate is selected when all three conditions hold.

- Age is at least 18.
- Score is greater than 75.
- Qualification is MCA or B.Tech.

A candidate who fails any condition is rejected.
