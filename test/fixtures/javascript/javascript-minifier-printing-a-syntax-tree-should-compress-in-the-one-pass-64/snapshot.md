## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] string[14,26|15,25]="use strict" ;[26,27] name[28,29] ([29,30] )[30,31] }[32,33] function[34,42] name[43,44] ([44,45] )[45,46] {[46,47] name[48,49] =[50,51] name[52,53] ([53,54] )[54,55] ;[55,56] name[57,58] ([58,59] name[59,60] )[60,61] }[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,33]
      body[0]: ExpressionStatement[14,27] directive="use strict"
        expression: Literal[14,26] value="use strict" raw="'use strict'"
      body[1]: ExpressionStatement[28,31]
        expression: CallExpression[28,31]
          callee: Identifier[28,29] name="g"
  body[1]: FunctionDeclaration[34,63]
    id: Identifier[43,44] name="h"
    body: BlockStatement[46,63]
      body[0]: ExpressionStatement[48,56]
        expression: AssignmentExpression[48,55] operator="="
          left: Identifier[48,49] name="x"
          right: CallExpression[52,55]
            callee: Identifier[52,53] name="g"
      body[1]: ExpressionStatement[57,61]
        expression: CallExpression[57,61]
          callee: Identifier[57,58] name="k"
          arguments: Identifier[59,60] name="x"
```

## prints {"mode":"beautify"}: code

```
function f() {
  "use strict";
  g();
}
function h() {
  x = g();
  k(x);
}
```

## prints {"mode":"minify"}: code

```
function f(){"use strict";g()}function h(){x=g();k(x)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){"use strict";g()}function h(){x=g(),k(x)}
```

## prints {"mode":"copy"}: code

```
function f(){ 'use strict'; g() } function h(){ x = g(); k(x) }
```
