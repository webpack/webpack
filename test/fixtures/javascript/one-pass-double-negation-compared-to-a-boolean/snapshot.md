## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] return[38,44] !/~[45,46] !/~[46,47] name[47,52] ==/!=/===/!==[53,56] true[57,61] ;[61,62] }[63,64] function[65,73] name[74,79] ([79,80] name[80,85] )[85,86] {[87,88] return[90,96] !/~[97,98] !/~[98,99] name[99,104] ==/!=/===/!==[105,107] true[108,112] ;[112,113] }[114,115] function[116,124] name[125,133] ([133,134] name[134,139] )[139,140] {[141,142] return[144,150] !/~[151,152] !/~[152,153] name[153,158] ==/!=/===/!==[159,162] false[163,168] ;[168,169] }[170,171] function[172,180] name[181,187] ([187,188] name[188,193] )[193,194] {[195,196] if[198,200] ([201,202] !/~[202,203] !/~[203,204] name[204,209] ==/!=/===/!==[210,213] true[214,218] )[218,219] name[220,223] .[223,224] name[224,228] ([228,229] string[229,237|230,236]="truthy" )[237,238] ;[238,239] if[241,243] ([244,245] !/~[245,246] !/~[246,247] name[247,252] .[252,253] name[253,259] ==/!=/===/!==[260,263] false[264,269] )[269,270] name[271,274] .[274,275] name[275,279] ([279,280] string[280,287|281,286]="empty" )[287,288] ;[288,289] }[290,291] function[292,300] name[301,308] ([308,309] name[309,310] ,[310,311] name[312,313] )[313,314] {[315,316] if[318,320] ([321,322] !/~[322,323] !/~[323,324] ([324,325] name[325,326] ||[327,329] name[330,331] )[331,332] ==/!=/===/!==[333,336] true[337,341] )[341,342] name[343,346] .[346,347] name[347,351] ([351,352] string[352,360|353,359]="either" )[360,361] ;[361,362] }[363,364] name[365,371] ([371,372] string[372,374|373,373]="" )[374,375] ;[375,376] name[377,383] ([383,384] [[384,385] num[385,386] ][386,387] )[387,388] ;[388,389] name[390,397] ([397,398] num[398,399] ,[399,400] num[401,402] )[402,403] ;[403,404] name[405,412] .[412,413] name[413,416] ([416,417] name[417,421] ([421,422] num[422,423] )[423,424] ,[424,425] name[426,430] ([430,431] string[431,434|432,433]="a" )[434,435] ,[435,436] name[437,442] ([442,443] num[443,444] )[444,445] ,[445,446] name[447,455] ([455,456] null[456,460] )[460,461] ,[461,462] name[463,471] ([471,472] {[472,473] }[473,474] )[474,475] ,[475,476] name[477,480] )[480,481] ;[481,482] end=483
```

## parses: tree

```
Program[0,483] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,64]
    id: Identifier[23,27] name="same"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,64]
      body: ReturnStatement[38,62]
        argument: BinaryExpression[45,61] operator="==="
          left: UnaryExpression[45,52] prefix operator="!"
            argument: UnaryExpression[46,52] prefix operator="!"
              argument: Identifier[47,52] name="value"
          right: Literal[57,61] value=true raw="true"
  body[2]: FunctionDeclaration[65,115]
    id: Identifier[74,79] name="loose"
    params: Identifier[80,85] name="value"
    body: BlockStatement[87,115]
      body: ReturnStatement[90,113]
        argument: BinaryExpression[97,112] operator="=="
          left: UnaryExpression[97,104] prefix operator="!"
            argument: UnaryExpression[98,104] prefix operator="!"
              argument: Identifier[99,104] name="value"
          right: Literal[108,112] value=true raw="true"
  body[3]: FunctionDeclaration[116,171]
    id: Identifier[125,133] name="opposite"
    params: Identifier[134,139] name="value"
    body: BlockStatement[141,171]
      body: ReturnStatement[144,169]
        argument: BinaryExpression[151,168] operator="==="
          left: UnaryExpression[151,158] prefix operator="!"
            argument: UnaryExpression[152,158] prefix operator="!"
              argument: Identifier[153,158] name="value"
          right: Literal[163,168] value=false raw="false"
  body[4]: FunctionDeclaration[172,291]
    id: Identifier[181,187] name="tested"
    params: Identifier[188,193] name="value"
    body: BlockStatement[195,291]
      body[0]: IfStatement[198,239]
        test: BinaryExpression[202,218] operator="==="
          left: UnaryExpression[202,209] prefix operator="!"
            argument: UnaryExpression[203,209] prefix operator="!"
              argument: Identifier[204,209] name="value"
          right: Literal[214,218] value=true raw="true"
        consequent: ExpressionStatement[220,239]
          expression: CallExpression[220,238]
            callee: MemberExpression[220,228]
              object: Identifier[220,223] name="log"
              property: Identifier[224,228] name="push"
            arguments: Literal[229,237] value="truthy" raw="\"truthy\""
      body[1]: IfStatement[241,289]
        test: BinaryExpression[245,269] operator="==="
          left: UnaryExpression[245,259] prefix operator="!"
            argument: UnaryExpression[246,259] prefix operator="!"
              argument: MemberExpression[247,259]
                object: Identifier[247,252] name="value"
                property: Identifier[253,259] name="length"
          right: Literal[264,269] value=false raw="false"
        consequent: ExpressionStatement[271,289]
          expression: CallExpression[271,288]
            callee: MemberExpression[271,279]
              object: Identifier[271,274] name="log"
              property: Identifier[275,279] name="push"
            arguments: Literal[280,287] value="empty" raw="\"empty\""
  body[5]: FunctionDeclaration[292,364]
    id: Identifier[301,308] name="grouped"
    params[0]: Identifier[309,310] name="a"
    params[1]: Identifier[312,313] name="b"
    body: BlockStatement[315,364]
      body: IfStatement[318,362]
        test: BinaryExpression[322,341] operator="==="
          left: UnaryExpression[322,332] prefix operator="!"
            argument: UnaryExpression[323,332] prefix operator="!"
              argument: LogicalExpression[325,331] operator="||"
                left: Identifier[325,326] name="a"
                right: Identifier[330,331] name="b"
          right: Literal[337,341] value=true raw="true"
        consequent: ExpressionStatement[343,362]
          expression: CallExpression[343,361]
            callee: MemberExpression[343,351]
              object: Identifier[343,346] name="log"
              property: Identifier[347,351] name="push"
            arguments: Literal[352,360] value="either" raw="\"either\""
  body[6]: ExpressionStatement[365,376]
    expression: CallExpression[365,375]
      callee: Identifier[365,371] name="tested"
      arguments: Literal[372,374] raw="\"\""
  body[7]: ExpressionStatement[377,389]
    expression: CallExpression[377,388]
      callee: Identifier[377,383] name="tested"
      arguments: ArrayExpression[384,387]
        elements: Literal[385,386] value=1 raw="1"
  body[8]: ExpressionStatement[390,404]
    expression: CallExpression[390,403]
      callee: Identifier[390,397] name="grouped"
      arguments[0]: Literal[398,399] value=0 raw="0"
      arguments[1]: Literal[401,402] value=1 raw="1"
  body[9]: ExpressionStatement[405,482]
    expression: CallExpression[405,481]
      callee: MemberExpression[405,416]
        object: Identifier[405,412] name="console"
        property: Identifier[413,416] name="log"
      arguments[0]: CallExpression[417,424]
        callee: Identifier[417,421] name="same"
        arguments: Literal[422,423] value=0 raw="0"
      arguments[1]: CallExpression[426,435]
        callee: Identifier[426,430] name="same"
        arguments: Literal[431,434] value="a" raw="\"a\""
      arguments[2]: CallExpression[437,445]
        callee: Identifier[437,442] name="loose"
        arguments: Literal[443,444] value=1 raw="1"
      arguments[3]: CallExpression[447,461]
        callee: Identifier[447,455] name="opposite"
        arguments: Literal[456,460] raw="null"
      arguments[4]: CallExpression[463,475]
        callee: Identifier[463,471] name="opposite"
        arguments: ObjectExpression[472,474]
      arguments[5]: Identifier[477,480] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function same(value) {
  return !!value === true;
}
function loose(value) {
  return !!value == true;
}
function opposite(value) {
  return !!value === false;
}
function tested(value) {
  if (!!value === true) log.push("truthy");
  if (!!value.length === false) log.push("empty");
}
function grouped(a, b) {
  if (!!(a || b) === true) log.push("either");
}
tested("");
tested([1]);
grouped(0, 1);
console.log(same(0), same("a"), loose(1), opposite(null), opposite({}), log);
```

## prints {"mode":"minify"}: code

```
var log=[];function same(value){return!!value===true}function loose(value){return!!value==true}function opposite(value){return!!value===false}function tested(value){if(!!value===true)log.push("truthy");if(!!value.length===false)log.push("empty")}function grouped(a,b){if(!!(a||b)===true)log.push("either")}tested("");tested([1]);grouped(0,1);console.log(same(0),same("a"),loose(1),opposite(null),opposite({}),log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function same(value){return!!value}function loose(value){return!!value}function opposite(value){return!value}function tested(value){value&&log.push("truthy"),!value.length&&log.push("empty")}function grouped(a,b){!!(a||b)===!0&&log.push("either")}tested(""),tested([1]),grouped(0,1),console.log(same(0),same("a"),loose(1),opposite(null),opposite({}),log);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function same(e){return!!e}function loose(e){return!!e}function opposite(e){return!e}function tested(e){e&&log.push("truthy"),!e.length&&log.push("empty")}function grouped(e,u){!!(e||u)===!0&&log.push("either")}tested(""),tested([1]),grouped(0,1),console.log(same(0),same("a"),loose(1),opposite(null),opposite({}),log);
```

## prints {"mode":"copy"}: code

```
var log = [];
function same(value) {
	return !!value === true;
}
function loose(value) {
	return !!value == true;
}
function opposite(value) {
	return !!value === false;
}
function tested(value) {
	if (!!value === true) log.push("truthy");
	if (!!value.length === false) log.push("empty");
}
function grouped(a, b) {
	if (!!(a || b) === true) log.push("either");
}
tested("");
tested([1]);
grouped(0, 1);
console.log(same(0), same("a"), loose(1), opposite(null), opposite({}), log);

```
