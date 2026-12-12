## tokenizes: tokens

```
comment[0,68|2,68|0,2]// var[69,72] name[73,78] =[79,80] ([81,82] )[82,83] =>[84,86] {[87,88] string[90,102|91,101]="use strict" ;[102,103] }[104,105] ;[105,106] var[107,110] name[111,121] =[122,123] ([124,125] name[125,126] ,[126,127] name[128,129] )[129,130] =>[131,133] {[134,135] string[137,149|138,148]="use strict" ;[149,150] string[152,159|153,158]="other" ;[159,160] }[161,162] ;[162,163] comment[164,216|166,216|164,166]// var[217,220] name[221,227] =[228,229] ([230,231] )[231,232] =>[233,235] {[236,237] string[239,251|240,250]="use strict" ;[251,252] var[254,257] name[258,265] =[266,267] num[268,269] ;[269,270] }[271,272] ;[272,273] comment[274,347|276,347|274,276]// var[348,351] name[352,356] =[357,358] ([359,360] )[360,361] =>[362,364] {[365,366] string[368,380|369,379]="use strict" ;[380,381] return[383,389] typeof[390,396] this[397,401] ;[401,402] }[403,404] ;[404,405] var[406,409] name[410,415] =[416,417] function[418,426] ([427,428] )[428,429] {[430,431] string[433,445|434,444]="use strict" ;[445,446] }[447,448] ;[448,449] name[450,457] .[457,458] name[458,461] ([461,462] name[462,467] ([467,468] )[468,469] ,[469,470] name[471,481] .[481,482] name[482,488] ,[488,489] name[490,494] ([494,495] )[495,496] ,[496,497] name[498,503] ([503,504] )[504,505] ,[505,506] name[507,512] .[512,513] name[513,519] ,[519,520] name[521,527] ([527,528] )[528,529] )[529,530] ;[530,531] try[532,535] {[536,537] name[539,546] .[546,547] name[547,550] ([550,551] name[551,556] .[556,557] name[557,563] )[563,564] ;[564,565] }[566,567] catch[568,573] ([574,575] name[575,580] )[580,581] {[582,583] name[585,592] .[592,593] name[593,596] ([596,597] name[597,602] .[602,603] name[603,607] )[607,608] ;[608,609] }[610,611] end=612
```

## parses: tree

```
Program[0,612] sourceType="module"
  body[0]: VariableDeclaration[69,106] kind="var"
    declarations: VariableDeclarator[73,105]
      id: Identifier[73,78] name="empty"
      init: ArrowFunctionExpression[81,105]
        body: BlockStatement[87,105]
          body: ExpressionStatement[90,103] directive="use strict"
            expression: Literal[90,102] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[107,163] kind="var"
    declarations: VariableDeclarator[111,162]
      id: Identifier[111,121] name="directives"
      init: ArrowFunctionExpression[124,162]
        params[0]: Identifier[125,126] name="a"
        params[1]: Identifier[128,129] name="b"
        body: BlockStatement[134,162]
          body[0]: ExpressionStatement[137,150] directive="use strict"
            expression: Literal[137,149] value="use strict" raw="\"use strict\""
          body[1]: ExpressionStatement[152,160] directive="other"
            expression: Literal[152,159] value="other" raw="\"other\""
  body[2]: VariableDeclaration[217,273] kind="var"
    declarations: VariableDeclarator[221,272]
      id: Identifier[221,227] name="unused"
      init: ArrowFunctionExpression[230,272]
        body: BlockStatement[236,272]
          body[0]: ExpressionStatement[239,252] directive="use strict"
            expression: Literal[239,251] value="use strict" raw="\"use strict\""
          body[1]: VariableDeclaration[254,270] kind="var"
            declarations: VariableDeclarator[258,269]
              id: Identifier[258,265] name="dropped"
              init: Literal[268,269] value=1 raw="1"
  body[3]: VariableDeclaration[348,405] kind="var"
    declarations: VariableDeclarator[352,404]
      id: Identifier[352,356] name="kept"
      init: ArrowFunctionExpression[359,404]
        body: BlockStatement[365,404]
          body[0]: ExpressionStatement[368,381] directive="use strict"
            expression: Literal[368,380] value="use strict" raw="\"use strict\""
          body[1]: ReturnStatement[383,402]
            argument: UnaryExpression[390,401] prefix operator="typeof"
              argument: ThisExpression[397,401]
  body[4]: VariableDeclaration[406,449] kind="var"
    declarations: VariableDeclarator[410,448]
      id: Identifier[410,415] name="named"
      init: FunctionExpression[418,448]
        body: BlockStatement[430,448]
          body: ExpressionStatement[433,446] directive="use strict"
            expression: Literal[433,445] value="use strict" raw="\"use strict\""
  body[5]: ExpressionStatement[450,531]
    expression: CallExpression[450,530]
      callee: MemberExpression[450,461]
        object: Identifier[450,457] name="console"
        property: Identifier[458,461] name="log"
      arguments[0]: CallExpression[462,469]
        callee: Identifier[462,467] name="empty"
      arguments[1]: MemberExpression[471,488]
        object: Identifier[471,481] name="directives"
        property: Identifier[482,488] name="length"
      arguments[2]: CallExpression[490,496]
        callee: Identifier[490,494] name="kept"
      arguments[3]: CallExpression[498,505]
        callee: Identifier[498,503] name="named"
      arguments[4]: MemberExpression[507,519]
        object: Identifier[507,512] name="named"
        property: Identifier[513,519] name="length"
      arguments[5]: CallExpression[521,529]
        callee: Identifier[521,527] name="unused"
  body[6]: TryStatement[532,611]
    block: BlockStatement[536,567]
      body: ExpressionStatement[539,565]
        expression: CallExpression[539,564]
          callee: MemberExpression[539,550]
            object: Identifier[539,546] name="console"
            property: Identifier[547,550] name="log"
          arguments: MemberExpression[551,563]
            object: Identifier[551,556] name="empty"
            property: Identifier[557,563] name="caller"
    handler: CatchClause[568,611]
      param: Identifier[575,580] name="error"
      body: BlockStatement[582,611]
        body: ExpressionStatement[585,609]
          expression: CallExpression[585,608]
            callee: MemberExpression[585,596]
              object: Identifier[585,592] name="console"
              property: Identifier[593,596] name="log"
            arguments: MemberExpression[597,607]
              object: Identifier[597,602] name="error"
              property: Identifier[603,607] name="name"
```

## prints {"mode":"beautify"}: code

```
var empty =
  () => {
    "use strict";
  };
var directives =
  (a, b) => {
    "use strict";
    "other";
  };
var unused =
  () => {
    "use strict";
    var dropped = 1;
  };
var kept =
  () => {
    "use strict";
    return typeof this;
  };
var named =
  function() {
    "use strict";
  };
console.log(
  empty(),
  directives.length,
  kept(),
  named(),
  named.length,
  unused()
);
try {
  console.log(empty.caller);
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
var empty=()=>{"use strict"};var directives=(a,b)=>{"use strict";"other"};var unused=()=>{"use strict";var dropped=1};var kept=()=>{"use strict";return typeof this};var named=function(){"use strict"};console.log(empty(),directives.length,kept(),named(),named.length,unused());try{console.log(empty.caller)}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var empty=()=>{},named=function(){"use strict"};console.log(empty(),((a,b)=>{}).length,(()=>{"use strict";return typeof this})(),named(),named.length,void 0);try{console.log(empty.caller)}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var empty=()=>{},directives=(a,b)=>{},unused=()=>{},kept=()=>{"use strict";return typeof this},named=function(){"use strict"};console.log(empty(),directives.length,kept(),named(),named.length,unused());try{console.log(empty.caller)}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
// An arrow's body of directives only says nothing: it prints empty.
var empty = () => {
	"use strict";
};
var directives = (a, b) => {
	"use strict";
	"other";
};
// So does one whose other statements print nothing.
var unused = () => {
	"use strict";
	var dropped = 1;
};
// One with a statement keeps it, and a function's, which has a `caller`.
var kept = () => {
	"use strict";
	return typeof this;
};
var named = function () {
	"use strict";
};
console.log(empty(), directives.length, kept(), named(), named.length, unused());
try {
	console.log(empty.caller);
} catch (error) {
	console.log(error.name);
}

```
