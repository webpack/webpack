## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] export[13,19] function[20,28] name[29,32] ([32,33] )[33,34] {[34,35] string[35,47|36,46]="use strict" ;[47,48] name[48,49] ([49,50] )[50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExportNamedDeclaration[13,52]
    declaration: FunctionDeclaration[20,52]
      id: Identifier[29,32] name="foo"
      body: BlockStatement[34,52]
        body[0]: ExpressionStatement[35,48] directive="use strict"
          expression: Literal[35,47] value="use strict" raw="\"use strict\""
        body[1]: ExpressionStatement[48,51]
          expression: CallExpression[48,51]
            callee: Identifier[48,49] name="g"
```

## prints {"mode":"beautify"}: code

```
"use strict";
export function foo() {
  "use strict";
  g();
}
```

## prints {"mode":"minify"}: code

```
"use strict";export function foo(){"use strict";g()}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function foo(){g()}
```

## prints {"mode":"copy"}: code

```
"use strict";export function foo(){"use strict";g()}
```
