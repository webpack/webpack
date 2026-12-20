## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] string[19,31|20,30]="use strict" ;[31,32] var[35,38] name[39,40] =[41,42] num[43,44] ;[44,45] string[48,60|49,59]="use strict" ;[60,61] }[62,63] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body: FunctionDeclaration[0,63]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,63]
      body[0]: ExpressionStatement[19,32] directive="use strict"
        expression: Literal[19,31] value="use strict" raw="\"use strict\""
      body[1]: VariableDeclaration[35,45] kind="var"
        declarations: VariableDeclarator[39,44]
          id: Identifier[39,40] name="a"
          init: Literal[43,44] value=1 raw="1"
      body[2]: ExpressionStatement[48,61]
        expression: Literal[48,60] value="use strict" raw="\"use strict\""
```

## prints {"mode":"beautify"}: code

```
function foo() {
  "use strict";
  var a = 1;
  "use strict";
}
```

## prints {"mode":"minify"}: code

```
function foo(){"use strict";var a=1;"use strict"}
```

## prints {"mode":"copy"}: code

```
function foo() {
  "use strict";
  var a = 1;
  "use strict";
}

```
