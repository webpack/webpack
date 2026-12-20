## tokenizes: tokens

```
const[0,5] name[6,20] =[21,22] comment[25,50|27,48|25,27]/* ([53,54] name[54,56] )[56,57] =>[58,60] comment[63,84|65,82|63,65]/* ([87,88] name[88,89] )[89,90] =>[91,93] name[94,95] .[95,96] name[96,98] ==/!=/===/!==[99,102] name[103,105] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body: VariableDeclaration[0,105] kind="const"
    declarations: VariableDeclarator[6,105]
      id: Identifier[6,20] name="createIdFilter"
      init: ArrowFunctionExpression[53,105] expression
        params: Identifier[54,56] name="id"
        body: ArrowFunctionExpression[87,105] expression
          params: Identifier[88,89] name="s"
          body: BinaryExpression[94,105] operator="==="
            left: MemberExpression[94,98]
              object: Identifier[94,95] name="s"
              property: Identifier[96,98] name="id"
            right: Identifier[103,105] name="id"
```

## prints {"mode":"beautify"}: code

```
const createIdFilter = (id) => (s) => s.id === id;
```

## prints {"mode":"minify"}: code

```
const createIdFilter=id=>s=>s.id===id;
```

## prints {"mode":"copy"}: code

```
const createIdFilter =
  /** @param {string} id */
  (id) =>
  /** @param {any} s */
  (s) => s.id === id

```
