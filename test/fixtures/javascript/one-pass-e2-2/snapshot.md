## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,21] ,[21,22] name[23,30] )[30,31] {[32,33] name[35,42] .[42,43] name[43,46] =[47,48] function[49,57] ([58,59] name[59,64] )[64,65] {[66,67] return[70,76] name[77,82] ([82,83] name[83,88] )[88,89] ;[89,90] }[92,93] ;[93,94] name[96,103] .[103,104] name[104,109] =[110,111] function[112,120] ([121,122] name[122,127] )[127,128] {[129,130] return[133,139] name[140,145] ([145,146] name[146,151] )[151,152] ;[152,153] }[155,156] ;[156,157] name[159,166] ([166,167] string[167,172|168,171]="lib" )[172,173] ;[173,174] var[176,179] name[180,187] =[188,189] true[190,194] ;[194,195] var[197,200] name[201,209] =[210,211] num[212,213] ;[213,214] function[216,224] name[225,230] ([230,231] name[231,236] )[236,237] {[238,239] if[242,244] ([245,246] !/~[246,247] name[247,254] )[254,255] return[256,262] string[263,268|264,267]="off" ;[268,269] if[272,274] ([275,276] name[276,284] ==/!=/===/!==[285,288] num[289,290] )[290,291] return[292,298] string[299,305|300,304]="zero" ;[305,306] return[309,315] name[316,321] ;[321,322] }[324,325] }[326,327] var[328,331] name[332,345] =[346,347] {[348,349] }[349,350] ;[350,351] name[352,356] ([356,357] name[357,370] ,[370,371] function[372,380] ([381,382] )[382,383] {[384,385] }[385,386] )[386,387] ;[387,388] name[389,396] .[396,397] name[397,400] ([400,401] name[401,414] .[414,415] name[415,418] ([418,419] num[419,420] )[420,421] )[421,422] ;[422,423] end=424
```

## parses: tree

```
Program[0,424] sourceType="module"
  body[0]: FunctionDeclaration[0,327]
    id: Identifier[9,13] name="load"
    params[0]: Identifier[14,21] name="exports"
    params[1]: Identifier[23,30] name="require"
    body: BlockStatement[32,327]
      body[0]: ExpressionStatement[35,94]
        expression: AssignmentExpression[35,93] operator="="
          left: MemberExpression[35,46]
            object: Identifier[35,42] name="exports"
            property: Identifier[43,46] name="run"
          right: FunctionExpression[49,93]
            params: Identifier[59,64] name="value"
            body: BlockStatement[66,93]
              body: ReturnStatement[70,90]
                argument: CallExpression[77,89]
                  callee: Identifier[77,82] name="check"
                  arguments: Identifier[83,88] name="value"
      body[1]: ExpressionStatement[96,157]
        expression: AssignmentExpression[96,156] operator="="
          left: MemberExpression[96,109]
            object: Identifier[96,103] name="exports"
            property: Identifier[104,109] name="again"
          right: FunctionExpression[112,156]
            params: Identifier[122,127] name="value"
            body: BlockStatement[129,156]
              body: ReturnStatement[133,153]
                argument: CallExpression[140,152]
                  callee: Identifier[140,145] name="check"
                  arguments: Identifier[146,151] name="value"
      body[2]: ExpressionStatement[159,174]
        expression: CallExpression[159,173]
          callee: Identifier[159,166] name="require"
          arguments: Literal[167,172] value="lib" raw="\"lib\""
      body[3]: VariableDeclaration[176,195] kind="var"
        declarations: VariableDeclarator[180,194]
          id: Identifier[180,187] name="enabled"
          init: Literal[190,194] value=true raw="true"
      body[4]: VariableDeclaration[197,214] kind="var"
        declarations: VariableDeclarator[201,213]
          id: Identifier[201,209] name="disabled"
          init: Literal[212,213] value=0 raw="0"
      body[5]: FunctionDeclaration[216,325]
        id: Identifier[225,230] name="check"
        params: Identifier[231,236] name="value"
        body: BlockStatement[238,325]
          body[0]: IfStatement[242,269]
            test: UnaryExpression[246,254] prefix operator="!"
              argument: Identifier[247,254] name="enabled"
            consequent: ReturnStatement[256,269]
              argument: Literal[263,268] value="off" raw="\"off\""
          body[1]: IfStatement[272,306]
            test: BinaryExpression[276,290] operator="==="
              left: Identifier[276,284] name="disabled"
              right: Literal[289,290] value=0 raw="0"
            consequent: ReturnStatement[292,306]
              argument: Literal[299,305] value="zero" raw="\"zero\""
          body[2]: ReturnStatement[309,322]
            argument: Identifier[316,321] name="value"
  body[1]: VariableDeclaration[328,351] kind="var"
    declarations: VariableDeclarator[332,350]
      id: Identifier[332,345] name="exportsObject"
      init: ObjectExpression[348,350]
  body[2]: ExpressionStatement[352,388]
    expression: CallExpression[352,387]
      callee: Identifier[352,356] name="load"
      arguments[0]: Identifier[357,370] name="exportsObject"
      arguments[1]: FunctionExpression[372,386]
        body: BlockStatement[384,386]
  body[3]: ExpressionStatement[389,423]
    expression: CallExpression[389,422]
      callee: MemberExpression[389,400]
        object: Identifier[389,396] name="console"
        property: Identifier[397,400] name="log"
      arguments: CallExpression[401,421]
        callee: MemberExpression[401,418]
          object: Identifier[401,414] name="exportsObject"
          property: Identifier[415,418] name="run"
        arguments: Literal[419,420] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function load(exports, require) {
  exports.run =
    function(value) {
      return check(value);
    };
  exports.again =
    function(value) {
      return check(value);
    };
  require("lib");
  var enabled = true;
  var disabled = 0;
  function check(value) {
    if (!enabled) return "off";
    if (disabled === 0) return "zero";
    return value;
  }
}
var exportsObject = {};
load(exportsObject, function() {});
console.log(exportsObject.run(1));
```

## prints {"mode":"minify"}: code

```
function load(exports,require){exports.run=function(value){return check(value)};exports.again=function(value){return check(value)};require("lib");var enabled=true;var disabled=0;function check(value){if(!enabled)return"off";if(disabled===0)return"zero";return value}}var exportsObject={};load(exportsObject,function(){});console.log(exportsObject.run(1));
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function load(exports,require){exports.run=function(value){return check(value)},exports.again=function(value){return check(value)},require("lib");var enabled=!0,disabled=0;function check(value){return!enabled?`off`:disabled===0?`zero`:value}}var exportsObject={};load(exportsObject,function(){}),console.log(exportsObject.run(1));
```

## prints {"mode":"copy"}: code

```
function load(exports, require) {
	exports.run = function (value) {
		return check(value);
	};
	exports.again = function (value) {
		return check(value);
	};
	require("lib");
	var enabled = true;
	var disabled = 0;
	function check(value) {
		if (!enabled) return "off";
		if (disabled === 0) return "zero";
		return value;
	}
}
var exportsObject = {};
load(exportsObject, function () {});
console.log(exportsObject.run(1));

```
