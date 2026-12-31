## tokenizes: tokens

```
comment[0,19|2,17|0,2]/* string[20,32|21,31]="use strict" ;[32,33] function[35,43] name[44,49] ([49,50] )[50,51] {[52,53] comment[55,73|57,71|55,57]/* string[75,87|76,86]="use strict" ;[87,88] return[90,96] typeof[97,103] this[104,108] ;[108,109] }[110,111] function[112,120] name[121,128] ([128,129] )[129,130] {[131,132] try[134,137] {[138,139] name[142,152] =[153,154] num[155,156] ;[156,157] return[160,166] string[167,175|168,174]="sloppy" ;[175,176] }[178,179] catch[180,185] ([186,187] name[187,192] )[192,193] {[194,195] return[198,204] name[205,210] .[210,211] name[211,215] ;[215,216] }[218,219] }[220,221] name[222,229] .[229,230] name[230,233] ([233,234] name[234,239] ([239,240] )[240,241] ,[241,242] name[243,250] ([250,251] )[251,252] )[252,253] ;[253,254] end=255
```

## parses: tree

```
Program[0,255] sourceType="module"
  body[0]: ExpressionStatement[20,33] directive="use strict"
    expression: Literal[20,32] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[35,111]
    id: Identifier[44,49] name="outer"
    body: BlockStatement[52,111]
      body[0]: ExpressionStatement[75,88] directive="use strict"
        expression: Literal[75,87] value="use strict" raw="\"use strict\""
      body[1]: ReturnStatement[90,109]
        argument: UnaryExpression[97,108] prefix operator="typeof"
          argument: ThisExpression[104,108]
  body[2]: FunctionDeclaration[112,221]
    id: Identifier[121,128] name="assigns"
    body: BlockStatement[131,221]
      body: TryStatement[134,219]
        block: BlockStatement[138,179]
          body[0]: ExpressionStatement[142,157]
            expression: AssignmentExpression[142,156] operator="="
              left: Identifier[142,152] name="undeclared"
              right: Literal[155,156] value=1 raw="1"
          body[1]: ReturnStatement[160,176]
            argument: Literal[167,175] value="sloppy" raw="\"sloppy\""
        handler: CatchClause[180,219]
          param: Identifier[187,192] name="error"
          body: BlockStatement[194,219]
            body: ReturnStatement[198,216]
              argument: MemberExpression[205,215]
                object: Identifier[205,210] name="error"
                property: Identifier[211,215] name="name"
  body[3]: ExpressionStatement[222,254]
    expression: CallExpression[222,253]
      callee: MemberExpression[222,233]
        object: Identifier[222,229] name="console"
        property: Identifier[230,233] name="log"
      arguments[0]: CallExpression[234,241]
        callee: Identifier[234,239] name="outer"
      arguments[1]: CallExpression[243,252]
        callee: Identifier[243,250] name="assigns"
```

## prints {"mode":"beautify"}: code

```
"use strict";

function outer() {
  "use strict";
  return typeof this;
}
function assigns() {
  try {
    undeclared = 1;
    return "sloppy";
  } catch (error) {
    return error.name;
  }
}
console.log(outer(), assigns());
```

## prints {"mode":"minify"}: code

```
"use strict";function outer(){"use strict";return typeof this}function assigns(){try{undeclared=1;return"sloppy"}catch(error){return error.name}}console.log(outer(),assigns());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":true}: code

```
/*! kept license */
"use strict";function outer(){
/*! kept notice */
return typeof this}function assigns(){try{return undeclared=1,"sloppy"}catch(r){return r.name}}console.log(outer(),assigns());
```

## prints {"mode":"copy"}: code

```
/*! kept license */
"use strict";

function outer() {
	/*! kept notice */
	"use strict";
	return typeof this;
}
function assigns() {
	try {
		undeclared = 1;
		return "sloppy";
	} catch (error) {
		return error.name;
	}
}
console.log(outer(), assigns());

```
