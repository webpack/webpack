## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] {[7,8] ([10,11] string[11,23|12,22]="use strict" )[23,24] ;[24,25] return[27,33] this[34,38] ;[38,39] }[40,41] )[41,42] ([42,43] )[43,44] ;[44,45] ([46,47] name[47,52] ([53,54] )[54,55] =>[56,58] {[59,60] ([62,63] string[63,75|64,74]="use strict" )[75,76] ;[76,77] name[79,80] =[81,82] num[83,84] ;[84,85] }[86,87] )[87,88] ([88,89] )[89,90] ;[90,91] ([92,93] ([93,94] )[94,95] =>[96,98] {[99,100] string[102,114|103,113]="use strict" ;[114,115] name[117,118] =[119,120] num[121,122] ;[122,123] }[124,125] )[125,126] ([126,127] )[127,128] ;[128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body[0]: ExpressionStatement[0,45]
    expression: CallExpression[0,44]
      callee: ArrowFunctionExpression[1,41]
        body: BlockStatement[7,41]
          body[0]: ExpressionStatement[10,25]
            expression: Literal[11,23] value="use strict" raw="\"use strict\""
          body[1]: ReturnStatement[27,39]
            argument: ThisExpression[34,38]
  body[1]: ExpressionStatement[46,91]
    expression: CallExpression[46,90]
      callee: ArrowFunctionExpression[47,87] async
        body: BlockStatement[59,87]
          body[0]: ExpressionStatement[62,77]
            expression: Literal[63,75] value="use strict" raw="\"use strict\""
          body[1]: ExpressionStatement[79,85]
            expression: AssignmentExpression[79,84] operator="="
              left: Identifier[79,80] name="x"
              right: Literal[83,84] value=1 raw="1"
  body[2]: ExpressionStatement[92,129]
    expression: CallExpression[92,128]
      callee: ArrowFunctionExpression[93,125]
        body: BlockStatement[99,125]
          body[0]: ExpressionStatement[102,115] directive="use strict"
            expression: Literal[102,114] value="use strict" raw="\"use strict\""
          body[1]: ExpressionStatement[117,123]
            expression: AssignmentExpression[117,122] operator="="
              left: Identifier[117,118] name="x"
              right: Literal[121,122] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    ;"use strict";
    return this;
  }
)();
(
  async () => {
    ;"use strict";
    x = 1;
  }
)();
(
  () => {
    "use strict";
    x = 1;
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{;"use strict";return this})();(async()=>{;"use strict";x=1})();(()=>{"use strict";x=1})();
```

## prints {"mode":"print"}: code

```
(()=>{;"use strict";return this})();(async()=>{;"use strict";x=1})();(()=>{"use strict";x=1})();
```

## prints {"mode":"copy"}: code

```
(() => {
	("use strict");
	return this;
})();
(async () => {
	("use strict");
	x = 1;
})();
(() => {
	"use strict";
	x = 1;
})();

```
