## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] function[12,20] ([21,22] )[22,23] {[24,25] if[27,29] ([30,31] num[31,32] )[32,33] {[34,35] }[35,36] string[38,50|39,49]="use strict" ;[50,51] return[53,59] name[60,64] ([64,65] string[65,71|66,70]="this" )[71,72] ==/!=/===/!==[73,76] name[77,86] ;[86,87] }[88,89] ([89,90] )[90,91] )[91,92] ;[92,93] name[94,101] .[101,102] name[102,105] ([105,106] function[106,114] ([115,116] )[116,117] {[118,119] ;[121,122] string[124,136|125,135]="use strict" ;[136,137] return[139,145] name[146,150] ([150,151] string[151,157|152,156]="this" )[157,158] ==/!=/===/!==[159,162] name[163,172] ;[172,173] }[174,175] ([175,176] )[176,177] )[177,178] ;[178,179] name[180,187] .[187,188] name[188,191] ([191,192] function[192,200] ([201,202] )[202,203] {[204,205] string[207,219|208,218]="use strict" ;[219,220] if[222,224] ([225,226] num[226,227] )[227,228] {[229,230] }[230,231] return[233,239] name[240,244] ([244,245] string[245,251|246,250]="this" )[251,252] ==/!=/===/!==[253,256] name[257,266] ;[266,267] }[268,269] ([269,270] )[270,271] )[271,272] ;[272,273] name[274,281] .[281,282] name[282,285] ([285,286] string[286,294|287,293]="before" )[294,295] ;[295,296] if[297,299] ([300,301] num[301,302] )[302,303] {[304,305] comment[306,343|308,341|306,308]/* }[344,345] name[346,353] .[353,354] name[354,357] ([357,358] string[358,365|359,364]="after" )[365,366] ;[366,367] name[368,375] .[375,376] name[376,379] ([379,380] string[380,388|381,387]="before" )[388,389] ;[389,390] comment[391,431|393,429|391,393]/* ;[431,432] name[433,440] .[440,441] name[441,444] ([444,445] string[445,452|446,451]="after" )[452,453] ;[453,454] end=455
```

## parses: tree

```
Program[0,455] sourceType="module"
  body[0]: ExpressionStatement[0,93]
    expression: CallExpression[0,92]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,91]
        callee: FunctionExpression[12,89]
          body: BlockStatement[24,89]
            body[0]: IfStatement[27,36]
              test: Literal[31,32] value=1 raw="1"
              consequent: BlockStatement[34,36]
            body[1]: ExpressionStatement[38,51]
              expression: Literal[38,50] value="use strict" raw="\"use strict\""
            body[2]: ReturnStatement[53,87]
              argument: BinaryExpression[60,86] operator="==="
                left: CallExpression[60,72]
                  callee: Identifier[60,64] name="eval"
                  arguments: Literal[65,71] value="this" raw="\"this\""
                right: Identifier[77,86] name="undefined"
  body[1]: ExpressionStatement[94,179]
    expression: CallExpression[94,178]
      callee: MemberExpression[94,105]
        object: Identifier[94,101] name="console"
        property: Identifier[102,105] name="log"
      arguments: CallExpression[106,177]
        callee: FunctionExpression[106,175]
          body: BlockStatement[118,175]
            body[0]: EmptyStatement[121,122]
            body[1]: ExpressionStatement[124,137]
              expression: Literal[124,136] value="use strict" raw="\"use strict\""
            body[2]: ReturnStatement[139,173]
              argument: BinaryExpression[146,172] operator="==="
                left: CallExpression[146,158]
                  callee: Identifier[146,150] name="eval"
                  arguments: Literal[151,157] value="this" raw="\"this\""
                right: Identifier[163,172] name="undefined"
  body[2]: ExpressionStatement[180,273]
    expression: CallExpression[180,272]
      callee: MemberExpression[180,191]
        object: Identifier[180,187] name="console"
        property: Identifier[188,191] name="log"
      arguments: CallExpression[192,271]
        callee: FunctionExpression[192,269]
          body: BlockStatement[204,269]
            body[0]: ExpressionStatement[207,220] directive="use strict"
              expression: Literal[207,219] value="use strict" raw="\"use strict\""
            body[1]: IfStatement[222,231]
              test: Literal[226,227] value=1 raw="1"
              consequent: BlockStatement[229,231]
            body[2]: ReturnStatement[233,267]
              argument: BinaryExpression[240,266] operator="==="
                left: CallExpression[240,252]
                  callee: Identifier[240,244] name="eval"
                  arguments: Literal[245,251] value="this" raw="\"this\""
                right: Identifier[257,266] name="undefined"
  body[3]: ExpressionStatement[274,296]
    expression: CallExpression[274,295]
      callee: MemberExpression[274,285]
        object: Identifier[274,281] name="console"
        property: Identifier[282,285] name="log"
      arguments: Literal[286,294] value="before" raw="\"before\""
  body[4]: IfStatement[297,345]
    test: Literal[301,302] value=1 raw="1"
    consequent: BlockStatement[304,345]
  body[5]: ExpressionStatement[346,367]
    expression: CallExpression[346,366]
      callee: MemberExpression[346,357]
        object: Identifier[346,353] name="console"
        property: Identifier[354,357] name="log"
      arguments: Literal[358,365] value="after" raw="\"after\""
  body[6]: ExpressionStatement[368,390]
    expression: CallExpression[368,389]
      callee: MemberExpression[368,379]
        object: Identifier[368,375] name="console"
        property: Identifier[376,379] name="log"
      arguments: Literal[380,388] value="before" raw="\"before\""
  body[7]: EmptyStatement[431,432]
  body[8]: ExpressionStatement[433,454]
    expression: CallExpression[433,453]
      callee: MemberExpression[433,444]
        object: Identifier[433,440] name="console"
        property: Identifier[441,444] name="log"
      arguments: Literal[445,452] value="after" raw="\"after\""
```

## prints {"mode":"beautify"}: code

```
console.log(
  function () {
    if (1) {}
    "use strict";
    return eval("this") === undefined;
  }()
);
console.log(
  function () {
    ;"use strict";
    return eval("this") === undefined;
  }()
);
console.log(
  function () {
    "use strict";
    if (1) {}
    return eval("this") === undefined;
  }()
);
console.log("before");
if (1) {}
console.log("after");
console.log("before");
console.log("after");
```

## prints {"mode":"minify"}: code

```
console.log(function(){if(1){}"use strict";return eval("this")===undefined}());console.log(function(){;"use strict";return eval("this")===undefined}());console.log(function(){"use strict";if(1){}return eval("this")===undefined}());console.log("before");if(1){}console.log("after");console.log("before");console.log("after");
```

## prints {"mode":"minify","compress":{"defaults":false,"dead_code":true,"evaluate":true,"side_effects":false,"directives":false,"sequences":true,"join_vars":true,"conditionals":true},"mangle":false,"sourceType":"script","module":false,"format":{"comments":"all"}}: code

```
console.log(function(){;"use strict";return eval("this")===undefined}()),console.log(function(){;"use strict";return eval("this")===undefined}()),console.log(function(){"use strict";return eval("this")===undefined}()),console.log("before");if(1){/*! @license retained-empty-branch */}console.log("after");console.log("before");
/*! @license retained-empty-semicolon */console.log("after");
```

## prints {"mode":"copy"}: code

```
console.log(function () {
	if (1) {}
	"use strict";
	return eval("this") === undefined;
}());
console.log(function () {
	;
	"use strict";
	return eval("this") === undefined;
}());
console.log(function () {
	"use strict";
	if (1) {}
	return eval("this") === undefined;
}());
console.log("before");
if (1) { /*! @license retained-empty-branch */ }
console.log("after");
console.log("before");
/*! @license retained-empty-semicolon */;
console.log("after");

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false,"format":{"comments":"all"}}: code

```
console.log(function(){return eval("this")===undefined}()),console.log(function(){return eval("this")===undefined}()),console.log(function(){"use strict";return eval("this")===undefined}()),console.log("before");if(1){/*! @license retained-empty-branch */}console.log("after");console.log("before");
/*! @license retained-empty-semicolon */console.log("after");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"module","module":true,"format":{"comments":"all"}}: code

```
console.log(function(){return eval("this")===undefined}()),console.log(function(){return eval("this")===undefined}()),console.log(function(){return eval("this")===undefined}()),console.log("before");if(1){/*! @license retained-empty-branch */}console.log("after");console.log("before");
/*! @license retained-empty-semicolon */console.log("after");
```
