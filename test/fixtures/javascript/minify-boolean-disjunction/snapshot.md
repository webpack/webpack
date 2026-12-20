## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] name[19,24] )[24,25] {[26,27] return[29,35] name[36,41] ==/!=/===/!==[42,44] null[45,49] ;[49,50] }[51,52] function[53,61] name[62,68] ([68,69] name[69,74] )[74,75] {[76,77] if[79,81] ([82,83] name[83,88] ==/!=/===/!==[89,91] null[92,96] ||[97,99] name[100,109] ([109,110] name[110,115] )[115,116] )[116,117] return[118,124] true[125,129] ;[129,130] return[132,138] false[139,144] ;[144,145] }[146,147] function[148,156] name[157,163] ([163,164] name[164,169] )[169,170] {[171,172] return[174,180] name[181,186] ==/!=/===/!==[187,189] null[190,194] &&[195,197] typeof[198,204] name[205,210] ==/!=/===/!==[211,214] string[215,223|216,222]="object" ?[224,225] true[226,230] :[231,232] false[233,238] ;[238,239] }[240,241] name[242,249] .[249,250] name[250,253] ([253,254] [[254,255] name[255,264] ,[264,265] num[266,267] ,[267,268] false[269,274] ,[274,275] {[276,277] }[277,278] ][278,279] .[279,280] name[280,283] ([283,284] name[284,290] )[290,291] )[291,292] ;[292,293] name[294,301] .[301,302] name[302,305] ([305,306] [[306,307] name[307,316] ,[316,317] num[318,319] ,[319,320] false[321,326] ,[326,327] {[328,329] }[329,330] ][330,331] .[331,332] name[332,335] ([335,336] name[336,342] )[342,343] )[343,344] ;[344,345] end=346
```

## parses: tree

```
Program[0,346] sourceType="module"
  body[0]: FunctionDeclaration[0,52]
    id: Identifier[9,18] name="isPresent"
    params: Identifier[19,24] name="value"
    body: BlockStatement[26,52]
      body: ReturnStatement[29,50]
        argument: BinaryExpression[36,49] operator="!="
          left: Identifier[36,41] name="value"
          right: Literal[45,49] raw="null"
  body[1]: FunctionDeclaration[53,147]
    id: Identifier[62,68] name="choose"
    params: Identifier[69,74] name="value"
    body: BlockStatement[76,147]
      body[0]: IfStatement[79,130]
        test: LogicalExpression[83,116] operator="||"
          left: BinaryExpression[83,96] operator="=="
            left: Identifier[83,88] name="value"
            right: Literal[92,96] raw="null"
          right: CallExpression[100,116]
            callee: Identifier[100,109] name="isPresent"
            arguments: Identifier[110,115] name="value"
        consequent: ReturnStatement[118,130]
          argument: Literal[125,129] value=true raw="true"
      body[1]: ReturnStatement[132,145]
        argument: Literal[139,144] value=false raw="false"
  body[2]: FunctionDeclaration[148,241]
    id: Identifier[157,163] name="object"
    params: Identifier[164,169] name="value"
    body: BlockStatement[171,241]
      body: ReturnStatement[174,239]
        argument: ConditionalExpression[181,238]
          test: LogicalExpression[181,223] operator="&&"
            left: BinaryExpression[181,194] operator="!="
              left: Identifier[181,186] name="value"
              right: Literal[190,194] raw="null"
            right: BinaryExpression[198,223] operator="==="
              left: UnaryExpression[198,210] prefix operator="typeof"
                argument: Identifier[205,210] name="value"
              right: Literal[215,223] value="object" raw="\"object\""
          consequent: Literal[226,230] value=true raw="true"
          alternate: Literal[233,238] value=false raw="false"
  body[3]: ExpressionStatement[242,293]
    expression: CallExpression[242,292]
      callee: MemberExpression[242,253]
        object: Identifier[242,249] name="console"
        property: Identifier[250,253] name="log"
      arguments: CallExpression[254,291]
        callee: MemberExpression[254,283]
          object: ArrayExpression[254,279]
            elements[0]: Identifier[255,264] name="undefined"
            elements[1]: Literal[266,267] value=0 raw="0"
            elements[2]: Literal[269,274] value=false raw="false"
            elements[3]: ObjectExpression[276,278]
          property: Identifier[280,283] name="map"
        arguments: Identifier[284,290] name="choose"
  body[4]: ExpressionStatement[294,345]
    expression: CallExpression[294,344]
      callee: MemberExpression[294,305]
        object: Identifier[294,301] name="console"
        property: Identifier[302,305] name="log"
      arguments: CallExpression[306,343]
        callee: MemberExpression[306,335]
          object: ArrayExpression[306,331]
            elements[0]: Identifier[307,316] name="undefined"
            elements[1]: Literal[318,319] value=0 raw="0"
            elements[2]: Literal[321,326] value=false raw="false"
            elements[3]: ObjectExpression[328,330]
          property: Identifier[332,335] name="map"
        arguments: Identifier[336,342] name="object"
```

## prints {"mode":"beautify"}: code

```
function isPresent(value) {
  return value != null;
}
function choose(value) {
  if (value == null || isPresent(value)) return true;
  return false;
}
function object(value) {
  return value != null && typeof value === "object" ? true : false;
}
console.log([undefined, 0, false, {}].map(choose));
console.log([undefined, 0, false, {}].map(object));
```

## prints {"mode":"minify"}: code

```
function isPresent(value){return value!=null}function choose(value){if(value==null||isPresent(value))return true;return false}function object(value){return value!=null&&typeof value==="object"?true:false}console.log([undefined,0,false,{}].map(choose));console.log([undefined,0,false,{}].map(object));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log([void 0,0,!1,{}].map(function(value){return value==null||value!=null})),console.log([void 0,0,!1,{}].map(function(value){return!!(value&&"object"==typeof value)}));
```

## prints {"mode":"copy"}: code

```
function isPresent(value) {
	return value != null;
}
function choose(value) {
	if (value == null || isPresent(value)) return true;
	return false;
}
function object(value) {
	return value != null && typeof value === "object" ? true : false;
}
console.log([undefined, 0, false, {}].map(choose));
console.log([undefined, 0, false, {}].map(object));

```
