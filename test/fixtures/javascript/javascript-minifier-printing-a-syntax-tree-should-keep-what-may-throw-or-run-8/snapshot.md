## tokenizes: tokens

```
name[0,1] ([1,2] function[2,10] ([11,12] )[12,13] {[14,15] new[16,19] ([20,21] function[21,29] name[30,31] ([31,32] )[32,33] {[34,35] string[36,48|37,47]="use strict" ;[48,49] name[50,51] =[52,53] num[54,55] ;[55,56] }[57,58] )[58,59] ([59,60] )[60,61] ;[61,62] }[63,64] )[64,65] ;[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body: ExpressionStatement[0,66]
    expression: CallExpression[0,65]
      callee: Identifier[0,1] name="t"
      arguments: FunctionExpression[2,64]
        body: BlockStatement[14,64]
          body: ExpressionStatement[16,62]
            expression: NewExpression[16,61]
              callee: FunctionExpression[21,58]
                id: Identifier[30,31] name="f"
                body: BlockStatement[34,58]
                  body[0]: ExpressionStatement[36,49] directive="use strict"
                    expression: Literal[36,48] value="use strict" raw="'use strict'"
                  body[1]: ExpressionStatement[50,56]
                    expression: AssignmentExpression[50,55] operator="="
                      left: Identifier[50,51] name="f"
                      right: Literal[54,55] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
t(
  function() {
    new function f() {
      "use strict";
      f = 1;
    };
  }
);
```

## prints {"mode":"minify"}: code

```
t(function(){new function f(){"use strict";f=1}});
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
t(function(){new function n(){"use strict";n=1}});
```

## prints {"mode":"copy"}: code

```
t(function () { new (function f() { 'use strict'; f = 1; })(); });
```
