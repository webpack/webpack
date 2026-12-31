## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] function[15,23] name[24,29] ([29,30] )[30,31] {[32,33] }[33,34] function[35,43] name[44,48] ([48,49] name[49,54] )[54,55] {[56,57] name[59,63] .[63,64] name[64,68] ([68,69] name[69,74] )[74,75] ;[75,76] return[78,84] name[85,90] ;[90,91] }[92,93] switch[94,100] ([101,102] num[102,103] )[103,104] {[105,106] case[108,112] num[113,114] :[114,115] var[118,121] name[122,123] =[124,125] num[126,127] ;[127,128] case[130,134] name[135,140] ([140,141] )[141,142] :[142,143] default[145,152] :[152,153] case[155,159] name[160,165] ([165,166] num[166,167] )[167,168] :[168,169] case[171,175] num[176,177] :[177,178] name[181,188] .[188,189] name[189,192] ([192,193] string[193,203|194,202]="declared" ,[203,204] name[205,206] )[206,207] ;[207,208] }[209,210] switch[211,217] ([218,219] num[219,220] )[220,221] {[222,223] case[225,229] num[230,231] :[231,232] var[235,238] name[239,240] =[241,242] num[243,244] ;[244,245] case[247,251] ([252,253] function[253,261] ([262,263] )[263,264] {[265,266] }[266,267] )[267,268] ([268,269] )[269,270] :[270,271] name[274,281] .[281,282] name[282,285] ([285,286] string[286,298|287,297]="expression" )[298,299] ;[299,300] break[303,308] ;[308,309] case[311,315] num[316,317] :[317,318] name[321,328] .[328,329] name[329,332] ([332,333] string[333,342|334,341]="matched" ,[342,343] name[344,345] )[345,346] ;[346,347] }[348,349] switch[350,356] ([357,358] num[358,359] )[359,360] {[361,362] case[364,368] name[369,374] ([374,375] name[375,379] ([379,380] string[380,386|381,385]="runs" )[386,387] )[387,388] :[388,389] name[392,399] .[399,400] name[400,403] ([403,404] string[404,417|405,416]="not reached" )[417,418] ;[418,419] break[422,427] ;[427,428] case[430,434] num[435,436] :[436,437] name[440,447] .[447,448] name[448,451] ([451,452] string[452,459|453,458]="third" )[459,460] ;[460,461] }[462,463] name[464,471] .[471,472] name[472,475] ([475,476] name[476,480] .[480,481] name[481,485] ([485,486] )[486,487] )[487,488] ;[488,489] end=490
```

## parses: tree

```
Program[0,490] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[15,34]
    id: Identifier[24,29] name="empty"
    body: BlockStatement[32,34]
  body[2]: FunctionDeclaration[35,93]
    id: Identifier[44,48] name="note"
    params: Identifier[49,54] name="value"
    body: BlockStatement[56,93]
      body[0]: ExpressionStatement[59,76]
        expression: CallExpression[59,75]
          callee: MemberExpression[59,68]
            object: Identifier[59,63] name="seen"
            property: Identifier[64,68] name="push"
          arguments: Identifier[69,74] name="value"
      body[1]: ReturnStatement[78,91]
        argument: Identifier[85,90] name="value"
  body[3]: SwitchStatement[94,210]
    discriminant: Literal[102,103] value=1 raw="1"
    cases[0]: SwitchCase[108,128]
      test: Literal[113,114] value=0 raw="0"
      consequent: VariableDeclaration[118,128] kind="var"
        declarations: VariableDeclarator[122,127]
          id: Identifier[122,123] name="x"
          init: Literal[126,127] value=1 raw="1"
    cases[1]: SwitchCase[130,143]
      test: CallExpression[135,142]
        callee: Identifier[135,140] name="empty"
    cases[2]: SwitchCase[145,153]
    cases[3]: SwitchCase[155,169]
      test: CallExpression[160,168]
        callee: Identifier[160,165] name="empty"
        arguments: Literal[166,167] value=2 raw="2"
    cases[4]: SwitchCase[171,208]
      test: Literal[176,177] value=1 raw="1"
      consequent: ExpressionStatement[181,208]
        expression: CallExpression[181,207]
          callee: MemberExpression[181,192]
            object: Identifier[181,188] name="console"
            property: Identifier[189,192] name="log"
          arguments[0]: Literal[193,203] value="declared" raw="\"declared\""
          arguments[1]: Identifier[205,206] name="x"
  body[4]: SwitchStatement[211,349]
    discriminant: Literal[219,220] value=2 raw="2"
    cases[0]: SwitchCase[225,245]
      test: Literal[230,231] value=0 raw="0"
      consequent: VariableDeclaration[235,245] kind="var"
        declarations: VariableDeclarator[239,244]
          id: Identifier[239,240] name="y"
          init: Literal[243,244] value=1 raw="1"
    cases[1]: SwitchCase[247,309]
      test: CallExpression[252,270]
        callee: FunctionExpression[253,267]
          body: BlockStatement[265,267]
      consequent[0]: ExpressionStatement[274,300]
        expression: CallExpression[274,299]
          callee: MemberExpression[274,285]
            object: Identifier[274,281] name="console"
            property: Identifier[282,285] name="log"
          arguments: Literal[286,298] value="expression" raw="\"expression\""
      consequent[1]: BreakStatement[303,309]
    cases[2]: SwitchCase[311,347]
      test: Literal[316,317] value=2 raw="2"
      consequent: ExpressionStatement[321,347]
        expression: CallExpression[321,346]
          callee: MemberExpression[321,332]
            object: Identifier[321,328] name="console"
            property: Identifier[329,332] name="log"
          arguments[0]: Literal[333,342] value="matched" raw="\"matched\""
          arguments[1]: Identifier[344,345] name="y"
  body[5]: SwitchStatement[350,463]
    discriminant: Literal[358,359] value=3 raw="3"
    cases[0]: SwitchCase[364,428]
      test: CallExpression[369,388]
        callee: Identifier[369,374] name="empty"
        arguments: CallExpression[375,387]
          callee: Identifier[375,379] name="note"
          arguments: Literal[380,386] value="runs" raw="\"runs\""
      consequent[0]: ExpressionStatement[392,419]
        expression: CallExpression[392,418]
          callee: MemberExpression[392,403]
            object: Identifier[392,399] name="console"
            property: Identifier[400,403] name="log"
          arguments: Literal[404,417] value="not reached" raw="\"not reached\""
      consequent[1]: BreakStatement[422,428]
    cases[1]: SwitchCase[430,461]
      test: Literal[435,436] value=3 raw="3"
      consequent: ExpressionStatement[440,461]
        expression: CallExpression[440,460]
          callee: MemberExpression[440,451]
            object: Identifier[440,447] name="console"
            property: Identifier[448,451] name="log"
          arguments: Literal[452,459] value="third" raw="\"third\""
  body[6]: ExpressionStatement[464,489]
    expression: CallExpression[464,488]
      callee: MemberExpression[464,475]
        object: Identifier[464,471] name="console"
        property: Identifier[472,475] name="log"
      arguments: CallExpression[476,487]
        callee: MemberExpression[476,485]
          object: Identifier[476,480] name="seen"
          property: Identifier[481,485] name="join"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function empty() {}
function note(value) {
  seen.push(value);
  return value;
}
switch (1) {
  case 0:
    var x = 1;
  case empty():
  default:
  case empty(2):
  case 1:
    console.log("declared", x);
}
switch (2) {
  case 0:
    var y = 1;
  case function () {}():
    console.log("expression");
    break;
  case 2:
    console.log("matched", y);
}
switch (3) {
  case empty(note("runs")):
    console.log("not reached");
    break;
  case 3:
    console.log("third");
}
console.log(seen.join());
```

## prints {"mode":"minify"}: code

```
var seen=[];function empty(){}function note(value){seen.push(value);return value}switch(1){case 0:var x=1;case empty():default:case empty(2):case 1:console.log("declared",x)}switch(2){case 0:var y=1;case function(){}():console.log("expression");break;case 2:console.log("matched",y)}switch(3){case empty(note("runs")):console.log("not reached");break;case 3:console.log("third")}console.log(seen.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var seen=[];function empty(){}console.log("declared",void 0),console.log("matched",void 0),empty((seen.push("runs"),"runs"))===3?console.log("not reached"):console.log("third"),console.log(seen.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[],x,y;function empty(){}function note(value){return seen.push(value),value}switch(1){case empty():case empty(2):}console.log("declared",x),console.log("matched",y),empty(note("runs"))===3?console.log("not reached"):console.log("third"),console.log(seen.join());
```

## prints {"mode":"copy"}: code

```
var seen = [];
function empty() {}
function note(value) {
	seen.push(value);
	return value;
}
switch (1) {
	case 0:
		var x = 1;
	case empty():
	default:
	case empty(2):
	case 1:
		console.log("declared", x);
}
switch (2) {
	case 0:
		var y = 1;
	case (function () {})():
		console.log("expression");
		break;
	case 2:
		console.log("matched", y);
}
switch (3) {
	case empty(note("runs")):
		console.log("not reached");
		break;
	case 3:
		console.log("third");
}
console.log(seen.join());

```
