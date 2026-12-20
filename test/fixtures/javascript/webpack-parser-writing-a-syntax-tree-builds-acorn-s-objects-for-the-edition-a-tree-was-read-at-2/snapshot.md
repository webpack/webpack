## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] {[15,16] name[17,20] name[21,22] ([22,23] )[23,24] {[25,26] return[27,33] num[34,35] ;[35,36] }[37,38] }[39,40] )[40,41] ;[41,42] function[43,51] name[52,53] ([53,54] )[54,55] {[56,57] }[57,58] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,42]
    expression: ObjectExpression[15,40]
      properties: Property[17,38] kind="get"
        key: Identifier[21,22] name="a"
        value: FunctionExpression[22,38]
          body: BlockStatement[25,38]
            body: ReturnStatement[27,36]
              argument: Literal[34,35] value=1 raw="1"
  body[2]: FunctionDeclaration[43,58]
    id: Identifier[52,53] name="b"
    body: BlockStatement[56,58]
```

## prints {"mode":"beautify"}: code

```
"use strict";
(
  {
    get a() {
      return 1;
    }
  }
);
function b() {}
```

## prints {"mode":"minify"}: code

```
"use strict";({get a(){return 1}});function b(){}
```

## prints {"mode":"copy"}: code

```
"use strict"; ({ get a() { return 1; } }); function b() {}

```
