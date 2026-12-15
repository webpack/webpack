## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] function[15,23] ([24,25] )[25,26] {[27,28] ([30,31] ([31,32] )[32,33] =>[34,36] name[37,44] .[44,45] name[45,48] ([48,49] typeof[49,55] this[56,60] )[60,61] )[61,62] ([62,63] )[63,64] ;[64,65] ([67,68] ([68,69] )[69,70] =>[71,73] name[74,81] .[81,82] name[82,85] ([85,86] typeof[86,92] name[93,102] ,[102,103] name[104,113] .[113,114] name[114,120] )[120,121] )[121,122] ([122,123] )[123,124] ;[124,125] ([127,128] function[128,136] ([137,138] )[138,139] {[140,141] ([144,145] ([145,146] )[146,147] =>[148,150] name[151,158] .[158,159] name[159,162] ([162,163] typeof[163,169] this[170,174] )[174,175] )[175,176] ([176,177] )[177,178] ;[178,179] }[181,182] )[182,183] ([183,184] )[184,185] ;[185,186] name[188,195] .[195,196] name[196,199] ([199,200] string[200,206|201,205]="done" )[206,207] ;[207,208] }[209,210] )[210,211] ([211,212] )[212,213] ;[213,214] end=215
```

## parses: tree

```
Program[0,215] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,214]
    expression: CallExpression[14,213]
      callee: FunctionExpression[15,210]
        body: BlockStatement[27,210]
          body[0]: ExpressionStatement[30,65]
            expression: CallExpression[30,64]
              callee: ArrowFunctionExpression[31,61] expression
                body: CallExpression[37,61]
                  callee: MemberExpression[37,48]
                    object: Identifier[37,44] name="console"
                    property: Identifier[45,48] name="log"
                  arguments: UnaryExpression[49,60] prefix operator="typeof"
                    argument: ThisExpression[56,60]
          body[1]: ExpressionStatement[67,125]
            expression: CallExpression[67,124]
              callee: ArrowFunctionExpression[68,121] expression
                body: CallExpression[74,121]
                  callee: MemberExpression[74,85]
                    object: Identifier[74,81] name="console"
                    property: Identifier[82,85] name="log"
                  arguments[0]: UnaryExpression[86,102] prefix operator="typeof"
                    argument: Identifier[93,102] name="arguments"
                  arguments[1]: MemberExpression[104,120]
                    object: Identifier[104,113] name="arguments"
                    property: Identifier[114,120] name="length"
          body[2]: ExpressionStatement[127,186]
            expression: CallExpression[127,185]
              callee: FunctionExpression[128,182]
                body: BlockStatement[140,182]
                  body: ExpressionStatement[144,179]
                    expression: CallExpression[144,178]
                      callee: ArrowFunctionExpression[145,175] expression
                        body: CallExpression[151,175]
                          callee: MemberExpression[151,162]
                            object: Identifier[151,158] name="console"
                            property: Identifier[159,162] name="log"
                          arguments: UnaryExpression[163,174] prefix operator="typeof"
                            argument: ThisExpression[170,174]
          body[3]: ExpressionStatement[188,208]
            expression: CallExpression[188,207]
              callee: MemberExpression[188,199]
                object: Identifier[188,195] name="console"
                property: Identifier[196,199] name="log"
              arguments: Literal[200,206] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
"use strict";
(
  function() {
    (() => console.log(typeof this))();
    (() => console.log(typeof arguments, arguments.length))();
    (
      function() {
        (() => console.log(typeof this))();
      }
    )();
    console.log("done");
  }
)();
```

## prints {"mode":"minify"}: code

```
"use strict";(function(){(()=>console.log(typeof this))();(()=>console.log(typeof arguments,arguments.length))();(function(){(()=>console.log(typeof this))()})();console.log("done")})();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
"use strict";(function(){console.log(typeof this),console.log(typeof arguments,arguments.length),function(){console.log(typeof this)}(),console.log("done")})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
"use strict";(function(){console.log(typeof this),console.log(typeof arguments,arguments.length),function(){console.log(typeof this)}(),console.log("done")})();
```

## prints {"mode":"copy"}: code

```
"use strict";
(function () {
	(() => console.log(typeof this))();
	(() => console.log(typeof arguments, arguments.length))();
	(function () {
		(() => console.log(typeof this))();
	})();
	console.log("done");
})();

```
