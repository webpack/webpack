## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] string[13,25|14,24]="use strict" ;[25,26] function[26,34] name[35,36] ([36,37] )[37,38] {[38,39] string[39,51|40,50]="use strict" ;[51,52] name[52,53] ([53,54] )[54,55] }[55,56] return[56,62] name[63,64] }[64,65] function[65,73] name[74,75] ([75,76] )[76,77] {[77,78] string[78,90|79,89]="use strict" ;[90,91] string[91,100|92,99]="use asm" ;[100,101] name[101,102] ([102,103] )[103,104] }[104,105] class[105,110] name[111,112] {[112,113] name[113,114] ([114,115] )[115,116] {[116,117] string[117,129|118,128]="use strict" ;[129,130] name[130,131] ([131,132] )[132,133] }[133,134] }[134,135] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: FunctionDeclaration[0,65]
    id: Identifier[9,10] name="a"
    body: BlockStatement[12,65]
      body[0]: ExpressionStatement[13,26] directive="use strict"
        expression: Literal[13,25] value="use strict" raw="\"use strict\""
      body[1]: FunctionDeclaration[26,56]
        id: Identifier[35,36] name="b"
        body: BlockStatement[38,56]
          body[0]: ExpressionStatement[39,52] directive="use strict"
            expression: Literal[39,51] value="use strict" raw="\"use strict\""
          body[1]: ExpressionStatement[52,55]
            expression: CallExpression[52,55]
              callee: Identifier[52,53] name="c"
      body[2]: ReturnStatement[56,64]
        argument: Identifier[63,64] name="b"
  body[1]: FunctionDeclaration[65,105]
    id: Identifier[74,75] name="e"
    body: BlockStatement[77,105]
      body[0]: ExpressionStatement[78,91] directive="use strict"
        expression: Literal[78,90] value="use strict" raw="\"use strict\""
      body[1]: ExpressionStatement[91,101] directive="use asm"
        expression: Literal[91,100] value="use asm" raw="\"use asm\""
      body[2]: ExpressionStatement[101,104]
        expression: CallExpression[101,104]
          callee: Identifier[101,102] name="f"
  body[2]: ClassDeclaration[105,135]
    id: Identifier[111,112] name="K"
    body: ClassBody[112,135]
      body: MethodDefinition[113,134] kind="method"
        key: Identifier[113,114] name="m"
        value: FunctionExpression[114,134]
          body: BlockStatement[116,134]
            body[0]: ExpressionStatement[117,130] directive="use strict"
              expression: Literal[117,129] value="use strict" raw="\"use strict\""
            body[1]: ExpressionStatement[130,133]
              expression: CallExpression[130,133]
                callee: Identifier[130,131] name="g"
```

## prints {"mode":"beautify"}: code

```
function a() {
  "use strict";
  function b() {
    "use strict";
    c();
  }
  return b;
}
function e() {
  "use strict";
  "use asm";
  f();
}
class K {
  m() {
    "use strict";
    g();
  }
}
```

## prints {"mode":"minify"}: code

```
function a(){"use strict";function b(){"use strict";c()}return b}function e(){"use strict";"use asm";f()}class K{m(){"use strict";g()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(){"use strict";return function(){c()}}function e(){"use strict";"use asm";f()}class K{m(){g()}}
```

## prints {"mode":"copy"}: code

```
function a(){"use strict";function b(){"use strict";c()}return b}function e(){"use strict";"use asm";f()}class K{m(){"use strict";g()}}
```
