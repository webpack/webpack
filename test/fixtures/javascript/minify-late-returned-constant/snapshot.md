## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] const[14,19] name[20,21] =[22,23] ([24,25] ([25,26] )[26,27] =>[28,30] {[31,32] name[34,37] name[38,39] =[40,41] num[42,43] ;[43,44] switch[46,52] ([53,54] name[54,55] )[55,56] {[57,58] case[61,65] name[66,67] :[67,68] name[72,77] function[78,86] name[87,88] ([88,89] )[89,90] {[91,92] }[92,93] }[95,96] return[98,104] name[105,106] ;[106,107] }[108,109] )[109,110] ([110,111] )[111,112] ;[112,113] name[114,121] .[121,122] name[122,125] ([125,126] name[126,127] )[127,128] ;[128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,113] kind="const"
    declarations: VariableDeclarator[20,112]
      id: Identifier[20,21] name="k"
      init: CallExpression[24,112]
        callee: ArrowFunctionExpression[25,109]
          body: BlockStatement[31,109]
            body[0]: VariableDeclaration[34,44] kind="let"
              declarations: VariableDeclarator[38,43]
                id: Identifier[38,39] name="x"
                init: Literal[42,43] value=1 raw="1"
            body[1]: SwitchStatement[46,96]
              discriminant: Identifier[54,55] name="x"
              cases: SwitchCase[61,93]
                test: Identifier[66,67] name="x"
                consequent: FunctionDeclaration[72,93] async
                  id: Identifier[87,88] name="x"
                  body: BlockStatement[91,93]
            body[2]: ReturnStatement[98,107]
              argument: Identifier[105,106] name="x"
  body[2]: ExpressionStatement[114,129]
    expression: CallExpression[114,128]
      callee: MemberExpression[114,125]
        object: Identifier[114,121] name="console"
        property: Identifier[122,125] name="log"
      arguments: Identifier[126,127] name="k"
```

## prints {"mode":"beautify"}: code

```
"use strict";
const k =
  (
    () => {
      let x = 1;
      switch (x) {
        case x:
          async function x() {}
      }
      return x;
    }
  )();
console.log(k);
```

## prints {"mode":"minify"}: code

```
"use strict";const k=(()=>{let x=1;switch(x){case x:async function x(){}}return x})();console.log(k);
```

## prints {"mode":"minify","ecma":2020,"compress":{"toplevel":true},"mangle":false}: code

```
"use strict";console.log(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{"toplevel":true},"mangle":true}: code

```
"use strict";console.log(1);
```

## prints {"mode":"copy"}: code

```
"use strict";
const k = (() => {
	let x = 1;
	switch (x) {
		case x:
			async function x() {}
	}
	return x;
})();
console.log(k);

```
