## blanks: errors

```
error[0,9]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,107] sourceType="module"
  body[0]: TSModuleDeclaration[0,68] kind="namespace"
    id: Identifier[10,11] name="A"
    body: TSModuleBlock[12,68]
      body[0]: ExpressionStatement[15,28] directive="use strict"
        expression: Literal[15,27] value="use strict" raw="\"use strict\""
      body[1]: ExportNamedDeclaration[30,49] exportKind="value"
        declaration: VariableDeclaration[37,49] kind="const"
          declarations: VariableDeclarator[43,48]
            id: Identifier[43,44] name="b"
            init: Literal[47,48] value=1 raw="1"
      body[2]: ExpressionStatement[51,66]
        expression: Literal[51,65] value="no directive" raw="\"no directive\""
  body[1]: TSModuleDeclaration[69,106] declare kind="module"
    id: Literal[84,87] value="c" raw="\"c\""
    body: TSModuleBlock[88,106]
      body: ExpressionStatement[91,104] directive="use strict"
        expression: Literal[91,103] value="use strict" raw="\"use strict\""
```

## prints {"typescript":true,"mode":"beautify"}: code

```
namespace A {
  "use strict";
  export const b = 1;
  "no directive";
}
declare module "c" {
  "use strict";
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
namespace A{"use strict";export const b=1;"no directive"}declare module"c"{"use strict"}
```
