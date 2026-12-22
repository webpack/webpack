## tokenizes: tokens

```
comment[0,76|2,76|0,2]// name[77,84] .[84,85] name[85,88] ([88,89] function[89,97] ([98,99] name[99,100] ,[100,101] name[102,103] )[103,104] {[105,106] }[106,107] .[107,108] name[108,114] )[114,115] ;[115,116] name[117,124] .[124,125] name[125,128] ([128,129] ([129,130] ([130,131] )[131,132] =>[133,135] {[136,137] }[137,138] )[138,139] .[139,140] name[140,146] ,[146,147] function[148,156] ([157,158] name[158,159] ,[159,160] name[161,162] =[163,164] num[165,166] ,[166,167] name[168,169] )[169,170] {[171,172] }[172,173] .[173,174] name[174,180] )[180,181] ;[181,182] name[183,190] .[190,191] name[191,194] ([194,195] function[195,203] ([204,205] name[205,206] ,[206,207] ...[208,211] name[211,215] )[215,216] {[217,218] }[218,219] .[219,220] name[220,226] ,[226,227] function[228,236] ([237,238] {[238,239] name[240,241] }[242,243] ,[243,244] [[245,246] name[246,247] ][247,248] )[248,249] {[250,251] }[251,252] .[252,253] name[253,259] )[259,260] ;[260,261] function[262,270] name[271,275] ([275,276] name[276,277] ,[277,278] name[279,280] ,[280,281] name[282,283] )[283,284] {[285,286] }[286,287] name[288,295] .[295,296] name[296,299] ([299,300] name[300,304] .[304,305] name[305,311] )[311,312] ;[312,313] name[314,321] .[321,322] name[322,325] ([325,326] ([328,329] function[329,337] name[338,339] ([339,340] name[340,341] )[341,342] {[343,344] function[347,355] name[356,357] ([357,358] )[358,359] {[360,361] }[361,362] return[365,371] name[372,373] .[373,374] name[374,380] ;[380,381] }[383,384] )[384,385] ([385,386] )[386,387] )[388,389] ;[389,390] comment[391,446|393,446|391,393]// function[447,455] name[456,461] ([461,462] name[462,463] )[463,464] {[465,466] }[466,467] name[468,475] .[475,476] name[476,479] ([479,480] name[480,485] .[485,486] name[486,492] ,[492,493] name[494,499] .[499,500] name[500,506] )[506,507] ;[507,508] function[509,517] name[518,525] ([525,526] name[526,527] )[527,528] {[529,530] }[530,531] name[532,538] .[538,539] name[539,553] ([553,554] name[554,561] ,[561,562] string[563,571|564,570]="length" ,[571,572] {[573,574] name[575,580] :[580,581] num[582,583] }[584,585] )[585,586] ;[586,587] name[588,595] .[595,596] name[596,599] ([599,600] name[600,607] .[607,608] name[608,614] )[614,615] ;[615,616] name[617,624] .[624,625] name[625,628] ([628,629] class[629,634] {[635,636] name[638,649] ([649,650] name[650,651] )[651,652] {[653,654] }[654,655] }[656,657] .[657,658] name[658,664] )[664,665] ;[665,666] name[667,674] .[674,675] name[675,678] ([678,679] delete[679,685] function[686,694] ([695,696] )[696,697] {[698,699] }[699,700] .[700,701] name[701,707] )[707,708] ;[708,709] end=710
```

## parses: tree

```
Program[0,710] sourceType="module"
  body[0]: ExpressionStatement[77,116]
    expression: CallExpression[77,115]
      callee: MemberExpression[77,88]
        object: Identifier[77,84] name="console"
        property: Identifier[85,88] name="log"
      arguments: MemberExpression[89,114]
        object: FunctionExpression[89,107]
          params[0]: Identifier[99,100] name="a"
          params[1]: Identifier[102,103] name="b"
          body: BlockStatement[105,107]
        property: Identifier[108,114] name="length"
  body[1]: ExpressionStatement[117,182]
    expression: CallExpression[117,181]
      callee: MemberExpression[117,128]
        object: Identifier[117,124] name="console"
        property: Identifier[125,128] name="log"
      arguments[0]: MemberExpression[129,146]
        object: ArrowFunctionExpression[130,138]
          body: BlockStatement[136,138]
        property: Identifier[140,146] name="length"
      arguments[1]: MemberExpression[148,180]
        object: FunctionExpression[148,173]
          params[0]: Identifier[158,159] name="a"
          params[1]: AssignmentPattern[161,166]
            left: Identifier[161,162] name="b"
            right: Literal[165,166] value=1 raw="1"
          params[2]: Identifier[168,169] name="c"
          body: BlockStatement[171,173]
        property: Identifier[174,180] name="length"
  body[2]: ExpressionStatement[183,261]
    expression: CallExpression[183,260]
      callee: MemberExpression[183,194]
        object: Identifier[183,190] name="console"
        property: Identifier[191,194] name="log"
      arguments[0]: MemberExpression[195,226]
        object: FunctionExpression[195,219]
          params[0]: Identifier[205,206] name="a"
          params[1]: RestElement[208,215]
            argument: Identifier[211,215] name="rest"
          body: BlockStatement[217,219]
        property: Identifier[220,226] name="length"
      arguments[1]: MemberExpression[228,259]
        object: FunctionExpression[228,252]
          params[0]: ObjectPattern[238,243]
            properties: Property[240,241] shorthand kind="init"
              key: Identifier[240,241] name="a"
              value: Identifier[240,241] name="a"
          params[1]: ArrayPattern[245,248]
            elements: Identifier[246,247] name="b"
          body: BlockStatement[250,252]
        property: Identifier[253,259] name="length"
  body[3]: FunctionDeclaration[262,287]
    id: Identifier[271,275] name="once"
    params[0]: Identifier[276,277] name="a"
    params[1]: Identifier[279,280] name="b"
    params[2]: Identifier[282,283] name="c"
    body: BlockStatement[285,287]
  body[4]: ExpressionStatement[288,313]
    expression: CallExpression[288,312]
      callee: MemberExpression[288,299]
        object: Identifier[288,295] name="console"
        property: Identifier[296,299] name="log"
      arguments: MemberExpression[300,311]
        object: Identifier[300,304] name="once"
        property: Identifier[305,311] name="length"
  body[5]: ExpressionStatement[314,390]
    expression: CallExpression[314,389]
      callee: MemberExpression[314,325]
        object: Identifier[314,321] name="console"
        property: Identifier[322,325] name="log"
      arguments: CallExpression[328,387]
        callee: FunctionExpression[329,384]
          id: Identifier[338,339] name="f"
          params: Identifier[340,341] name="a"
          body: BlockStatement[343,384]
            body[0]: FunctionDeclaration[347,362]
              id: Identifier[356,357] name="f"
              body: BlockStatement[360,362]
            body[1]: ReturnStatement[365,381]
              argument: MemberExpression[372,380]
                object: Identifier[372,373] name="f"
                property: Identifier[374,380] name="length"
  body[6]: FunctionDeclaration[447,467]
    id: Identifier[456,461] name="twice"
    params: Identifier[462,463] name="a"
    body: BlockStatement[465,467]
  body[7]: ExpressionStatement[468,508]
    expression: CallExpression[468,507]
      callee: MemberExpression[468,479]
        object: Identifier[468,475] name="console"
        property: Identifier[476,479] name="log"
      arguments[0]: MemberExpression[480,492]
        object: Identifier[480,485] name="twice"
        property: Identifier[486,492] name="length"
      arguments[1]: MemberExpression[494,506]
        object: Identifier[494,499] name="twice"
        property: Identifier[500,506] name="length"
  body[8]: FunctionDeclaration[509,531]
    id: Identifier[518,525] name="defined"
    params: Identifier[526,527] name="a"
    body: BlockStatement[529,531]
  body[9]: ExpressionStatement[532,587]
    expression: CallExpression[532,586]
      callee: MemberExpression[532,553]
        object: Identifier[532,538] name="Object"
        property: Identifier[539,553] name="defineProperty"
      arguments[0]: Identifier[554,561] name="defined"
      arguments[1]: Literal[563,571] value="length" raw="\"length\""
      arguments[2]: ObjectExpression[573,585]
        properties: Property[575,583] kind="init"
          key: Identifier[575,580] name="value"
          value: Literal[582,583] value=7 raw="7"
  body[10]: ExpressionStatement[588,616]
    expression: CallExpression[588,615]
      callee: MemberExpression[588,599]
        object: Identifier[588,595] name="console"
        property: Identifier[596,599] name="log"
      arguments: MemberExpression[600,614]
        object: Identifier[600,607] name="defined"
        property: Identifier[608,614] name="length"
  body[11]: ExpressionStatement[617,666]
    expression: CallExpression[617,665]
      callee: MemberExpression[617,628]
        object: Identifier[617,624] name="console"
        property: Identifier[625,628] name="log"
      arguments: MemberExpression[629,664]
        object: ClassExpression[629,657]
          body: ClassBody[635,657]
            body: MethodDefinition[638,655] kind="constructor"
              key: Identifier[638,649] name="constructor"
              value: FunctionExpression[649,655]
                params: Identifier[650,651] name="a"
                body: BlockStatement[653,655]
        property: Identifier[658,664] name="length"
  body[12]: ExpressionStatement[667,709]
    expression: CallExpression[667,708]
      callee: MemberExpression[667,678]
        object: Identifier[667,674] name="console"
        property: Identifier[675,678] name="log"
      arguments: UnaryExpression[679,707] prefix operator="delete"
        argument: MemberExpression[686,707]
          object: FunctionExpression[686,700]
            body: BlockStatement[698,700]
          property: Identifier[701,707] name="length"
```

## prints {"mode":"beautify"}: code

```
console.log(function (a, b) {}.length);
console.log((() => {}).length, function (a, b = 1, c) {}.length);
console.log(function (a, ...rest) {}.length, function ({ a }, [b]) {}.length);
function once(a, b, c) {}
console.log(once.length);
console.log(
  function f(a) {
    function f() {}
    return f.length;
  }()
);
function twice(a) {}
console.log(twice.length, twice.length);
function defined(a) {}
Object.defineProperty(defined, "length", { value: 7 });
console.log(defined.length);
console.log(
  class {
    constructor(a) {}
  }.length
);
console.log(delete function () {}.length);
```

## prints {"mode":"minify"}: code

```
console.log(function(a,b){}.length);console.log((()=>{}).length,function(a,b=1,c){}.length);console.log(function(a,...rest){}.length,function({a},[b]){}.length);function once(a,b,c){}console.log(once.length);console.log(function f(a){function f(){}return f.length}());function twice(a){}console.log(twice.length,twice.length);function defined(a){}Object.defineProperty(defined,"length",{value:7});console.log(defined.length);console.log(class{constructor(a){}}.length);console.log(delete function(){}.length);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function twice(a){}function defined(a){}console.log(2),console.log(0,1),console.log(1,2),console.log(3),console.log(0),console.log(1,1),Object.defineProperty(defined,"length",{value:7}),console.log(defined.length),console.log(class{constructor(a){}}.length),console.log(delete function(){}.length);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function once(a,b,c){}function twice(a){}function defined(a){}console.log(2),console.log(0,1),console.log(1,2),console.log(3),console.log(0),console.log(1,1),Object.defineProperty(defined,"length",{value:7}),console.log(defined.length),console.log(class{constructor(a){}}.length),console.log(delete function(){}.length);
```

## prints {"mode":"copy"}: code

```
// A function's own `length` counts its parameters before a default or rest.
console.log(function (a, b) {}.length);
console.log((() => {}).length, function (a, b = 1, c) {}.length);
console.log(function (a, ...rest) {}.length, function ({ a }, [b]) {}.length);
function once(a, b, c) {}
console.log(once.length);
console.log(
	(function f(a) {
		function f() {}
		return f.length;
	})()
);
// Read twice, redefined or a class's, it stays a read.
function twice(a) {}
console.log(twice.length, twice.length);
function defined(a) {}
Object.defineProperty(defined, "length", { value: 7 });
console.log(defined.length);
console.log(class {
	constructor(a) {}
}.length);
console.log(delete function () {}.length);

```
