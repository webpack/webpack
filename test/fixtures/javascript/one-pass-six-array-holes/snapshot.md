## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] name[12,17] ([17,18] num[18,19] )[19,20] ;[20,21] name[22,29] .[29,30] name[30,33] ([33,34] name[34,39] .[39,40] name[40,46] ,[46,47] num[48,49] in[50,52] name[53,58] ,[58,59] num[60,61] in[62,64] name[65,70] )[70,71] ;[71,72] name[73,80] .[80,81] name[81,84] ([84,85] new[85,88] name[89,94] ([94,95] num[95,96] )[96,97] .[97,98] name[98,104] ,[104,105] name[106,111] ([111,112] num[112,113] )[113,114] .[114,115] name[115,121] )[121,122] ;[122,123] function[124,132] name[133,141] ([141,142] name[142,147] )[147,148] {[149,150] name[152,159] .[159,160] name[160,163] ([163,164] name[164,169] ([169,170] num[170,171] )[171,172] )[172,173] ;[173,174] }[175,176] name[177,185] ([185,186] function[186,194] ([195,196] name[196,201] )[201,202] {[203,204] return[205,211] name[212,217] +/-[218,219] num[220,221] ;[221,222] }[223,224] )[224,225] ;[225,226] try[227,230] {[231,232] class[234,239] name[240,247] extends[248,255] name[256,261] ([261,262] num[262,263] )[263,264] {[265,266] }[266,267] name[269,276] .[276,277] name[277,280] ([280,281] name[281,288] )[288,289] ;[289,290] }[291,292] catch[293,298] ([299,300] name[300,305] )[305,306] {[307,308] name[310,317] .[317,318] name[318,321] ([321,322] name[322,327] .[327,328] name[328,332] )[332,333] ;[333,334] }[335,336] end=337
```

## parses: tree

```
Program[0,337] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="var"
    declarations: VariableDeclarator[4,20]
      id: Identifier[4,9] name="array"
      init: CallExpression[12,20]
        callee: Identifier[12,17] name="Array"
        arguments: Literal[18,19] value=6 raw="6"
  body[1]: ExpressionStatement[22,72]
    expression: CallExpression[22,71]
      callee: MemberExpression[22,33]
        object: Identifier[22,29] name="console"
        property: Identifier[30,33] name="log"
      arguments[0]: MemberExpression[34,46]
        object: Identifier[34,39] name="array"
        property: Identifier[40,46] name="length"
      arguments[1]: BinaryExpression[48,58] operator="in"
        left: Literal[48,49] value=0 raw="0"
        right: Identifier[53,58] name="array"
      arguments[2]: BinaryExpression[60,70] operator="in"
        left: Literal[60,61] value=5 raw="5"
        right: Identifier[65,70] name="array"
  body[2]: ExpressionStatement[73,123]
    expression: CallExpression[73,122]
      callee: MemberExpression[73,84]
        object: Identifier[73,80] name="console"
        property: Identifier[81,84] name="log"
      arguments[0]: MemberExpression[85,104]
        object: NewExpression[85,97]
          callee: Identifier[89,94] name="Array"
          arguments: Literal[95,96] value=6 raw="6"
        property: Identifier[98,104] name="length"
      arguments[1]: MemberExpression[106,121]
        object: CallExpression[106,114]
          callee: Identifier[106,111] name="Array"
          arguments: Literal[112,113] value=7 raw="7"
        property: Identifier[115,121] name="length"
  body[3]: FunctionDeclaration[124,176]
    id: Identifier[133,141] name="shadowed"
    params: Identifier[142,147] name="Array"
    body: BlockStatement[149,176]
      body: ExpressionStatement[152,174]
        expression: CallExpression[152,173]
          callee: MemberExpression[152,163]
            object: Identifier[152,159] name="console"
            property: Identifier[160,163] name="log"
          arguments: CallExpression[164,172]
            callee: Identifier[164,169] name="Array"
            arguments: Literal[170,171] value=6 raw="6"
  body[4]: ExpressionStatement[177,226]
    expression: CallExpression[177,225]
      callee: Identifier[177,185] name="shadowed"
      arguments: FunctionExpression[186,224]
        params: Identifier[196,201] name="value"
        body: BlockStatement[203,224]
          body: ReturnStatement[205,222]
            argument: BinaryExpression[212,221] operator="+"
              left: Identifier[212,217] name="value"
              right: Literal[220,221] value=1 raw="1"
  body[5]: TryStatement[227,336]
    block: BlockStatement[231,292]
      body[0]: ClassDeclaration[234,267]
        id: Identifier[240,247] name="Invalid"
        superClass: CallExpression[256,264]
          callee: Identifier[256,261] name="Array"
          arguments: Literal[262,263] value=6 raw="6"
        body: ClassBody[265,267]
      body[1]: ExpressionStatement[269,290]
        expression: CallExpression[269,289]
          callee: MemberExpression[269,280]
            object: Identifier[269,276] name="console"
            property: Identifier[277,280] name="log"
          arguments: Identifier[281,288] name="Invalid"
    handler: CatchClause[293,336]
      param: Identifier[300,305] name="error"
      body: BlockStatement[307,336]
        body: ExpressionStatement[310,334]
          expression: CallExpression[310,333]
            callee: MemberExpression[310,321]
              object: Identifier[310,317] name="console"
              property: Identifier[318,321] name="log"
            arguments: MemberExpression[322,332]
              object: Identifier[322,327] name="error"
              property: Identifier[328,332] name="name"
```

## prints {"mode":"beautify"}: code

```
var array = Array(6);
console.log(array.length, 0 in array, 5 in array);
console.log(new Array(6).length, Array(7).length);
function shadowed(Array) {
  console.log(Array(6));
}
shadowed(
  function(value) {
    return value + 1;
  }
);
try {
  class Invalid extends(Array(6)){}
  console.log(Invalid);
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
var array=Array(6);console.log(array.length,0 in array,5 in array);console.log(new Array(6).length,Array(7).length);function shadowed(Array){console.log(Array(6))}shadowed(function(value){return value+1});try{class Invalid extends(Array(6)){}console.log(Invalid)}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","ecma":2015,"compress":{},"mangle":false}: code

```
var array=[,,,,,,];console.log(array.length,0 in array,5 in array),console.log(6,Array(7).length);function shadowed(Array){console.log(Array(6))}shadowed(function(value){return value+1});try{class Invalid extends([,,,,,,]){}console.log(Invalid)}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","ecma":2015,"compress":{},"mangle":true}: code

```
var array=[,,,,,,];console.log(array.length,0 in array,5 in array),console.log(6,Array(7).length);function shadowed(r){console.log(r(6))}shadowed(function(r){return r+1});try{class r extends([,,,,,,]){}console.log(r)}catch(r){console.log(r.name)}
```

## prints {"mode":"copy"}: code

```
var array = Array(6);
console.log(array.length, 0 in array, 5 in array);
console.log(new Array(6).length, Array(7).length);
function shadowed(Array) {
	console.log(Array(6));
}
shadowed(function (value) { return value + 1; });
try {
	class Invalid extends Array(6) {}
	console.log(Invalid);
} catch (error) {
	console.log(error.name);
}

```
