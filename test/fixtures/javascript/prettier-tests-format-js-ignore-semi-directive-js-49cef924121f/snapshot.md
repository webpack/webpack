## tokenizes: tokens

```
comment[0,18|2,18|0,2]// string[19,31|20,30]="use strict" ;[31,32] [[33,34] ][34,35] .[35,36] name[36,43] ([43,44] )[44,45] ;[45,46] function[48,56] name[57,60] ([60,61] )[61,62] {[63,64] comment[65,83|67,83|65,67]// string[84,96|85,95]="use strict" ;[96,97] [[98,99] ][99,100] .[100,101] name[101,108] ([108,109] )[109,110] ;[110,111] }[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body[0]: ExpressionStatement[19,32] directive="use strict"
    expression: Literal[19,31] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[33,46]
    expression: CallExpression[33,45]
      callee: MemberExpression[33,43]
        object: ArrayExpression[33,35]
        property: Identifier[36,43] name="forEach"
  body[2]: FunctionDeclaration[48,113]
    id: Identifier[57,60] name="foo"
    body: BlockStatement[63,113]
      body[0]: ExpressionStatement[84,97] directive="use strict"
        expression: Literal[84,96] value="use strict" raw="'use strict'"
      body[1]: ExpressionStatement[98,111]
        expression: CallExpression[98,110]
          callee: MemberExpression[98,108]
            object: ArrayExpression[98,100]
            property: Identifier[101,108] name="forEach"
```

## prints {"mode":"beautify"}: code

```
"use strict";
[].forEach();

function foo() {
  "use strict";
  [].forEach();
}
```

## prints {"mode":"minify"}: code

```
"use strict";[].forEach();function foo(){"use strict";[].forEach()}
```

## prints {"mode":"copy"}: code

```
// prettier-ignore
'use strict';
[].forEach();

function foo() {
// prettier-ignore
'use strict';
[].forEach();
}

```
