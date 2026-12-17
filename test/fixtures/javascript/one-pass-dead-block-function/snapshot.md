## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] false[12,17] ;[17,18] if[19,21] ([22,23] name[23,26] )[26,27] {[28,29] name[31,38] .[38,39] name[39,42] ([42,43] string[43,56|44,55]="unreachable" )[56,57] ;[57,58] var[60,63] name[64,68] ;[68,69] function[71,79] name[80,87] ([87,88] )[88,89] {[90,91] }[91,92] }[93,94] name[95,102] .[102,103] name[103,106] ([106,107] typeof[107,113] name[114,118] ,[118,119] typeof[120,126] name[127,134] )[134,135] ;[135,136] if[138,140] ([141,142] num[142,143] )[143,144] name[145,152] .[152,153] name[153,156] ([156,157] string[157,164|158,163]="taken" )[164,165] ;[165,166] else[167,171] {[172,173] function[175,183] name[184,189] ([189,190] )[190,191] {[192,193] }[193,194] }[195,196] name[197,204] .[204,205] name[205,208] ([208,209] typeof[209,215] name[216,221] )[221,222] ;[222,223] function[225,233] name[234,239] ([239,240] )[240,241] {[242,243] if[245,247] ([248,249] num[249,250] )[250,251] {[252,253] function[256,264] name[265,270] ([270,271] )[271,272] {[273,274] }[274,275] }[277,278] return[280,286] typeof[287,293] name[294,299] ;[299,300] }[301,302] name[303,310] .[310,311] name[311,314] ([314,315] name[315,320] ([320,321] )[321,322] )[322,323] ;[323,324] if[326,328] ([329,330] num[330,331] )[331,332] {[333,334] name[336,339] name[340,347] ;[347,348] {[350,351] function[354,362] name[363,370] ([370,371] )[371,372] {[373,374] }[374,375] }[377,378] }[379,380] name[381,388] .[388,389] name[389,392] ([392,393] typeof[393,399] name[400,407] )[407,408] ;[408,409] if[411,413] ([414,415] num[415,416] )[416,417] {[418,419] name[421,426] function[427,435] name[436,441] ([441,442] )[442,443] {[444,445] }[445,446] }[447,448] name[449,456] .[456,457] name[457,460] ([460,461] typeof[461,467] name[468,473] )[473,474] ;[474,475] end=476
```

## parses: tree

```
Program[0,476] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,9] name="OFF"
      init: Literal[12,17] value=false raw="false"
  body[1]: IfStatement[19,94]
    test: Identifier[23,26] name="OFF"
    consequent: BlockStatement[28,94]
      body[0]: ExpressionStatement[31,58]
        expression: CallExpression[31,57]
          callee: MemberExpression[31,42]
            object: Identifier[31,38] name="console"
            property: Identifier[39,42] name="log"
          arguments: Literal[43,56] value="unreachable" raw="\"unreachable\""
      body[1]: VariableDeclaration[60,69] kind="var"
        declarations: VariableDeclarator[64,68]
          id: Identifier[64,68] name="kept"
      body[2]: FunctionDeclaration[71,92]
        id: Identifier[80,87] name="hoisted"
        body: BlockStatement[90,92]
  body[2]: ExpressionStatement[95,136]
    expression: CallExpression[95,135]
      callee: MemberExpression[95,106]
        object: Identifier[95,102] name="console"
        property: Identifier[103,106] name="log"
      arguments[0]: UnaryExpression[107,118] prefix operator="typeof"
        argument: Identifier[114,118] name="kept"
      arguments[1]: UnaryExpression[120,134] prefix operator="typeof"
        argument: Identifier[127,134] name="hoisted"
  body[3]: IfStatement[138,196]
    test: Literal[142,143] value=1 raw="1"
    consequent: ExpressionStatement[145,166]
      expression: CallExpression[145,165]
        callee: MemberExpression[145,156]
          object: Identifier[145,152] name="console"
          property: Identifier[153,156] name="log"
        arguments: Literal[157,164] value="taken" raw="\"taken\""
    alternate: BlockStatement[172,196]
      body: FunctionDeclaration[175,194]
        id: Identifier[184,189] name="other"
        body: BlockStatement[192,194]
  body[4]: ExpressionStatement[197,223]
    expression: CallExpression[197,222]
      callee: MemberExpression[197,208]
        object: Identifier[197,204] name="console"
        property: Identifier[205,208] name="log"
      arguments: UnaryExpression[209,221] prefix operator="typeof"
        argument: Identifier[216,221] name="other"
  body[5]: FunctionDeclaration[225,302]
    id: Identifier[234,239] name="inner"
    body: BlockStatement[242,302]
      body[0]: IfStatement[245,278]
        test: Literal[249,250] value=0 raw="0"
        consequent: BlockStatement[252,278]
          body: FunctionDeclaration[256,275]
            id: Identifier[265,270] name="local"
            body: BlockStatement[273,275]
      body[1]: ReturnStatement[280,300]
        argument: UnaryExpression[287,299] prefix operator="typeof"
          argument: Identifier[294,299] name="local"
  body[6]: ExpressionStatement[303,324]
    expression: CallExpression[303,323]
      callee: MemberExpression[303,314]
        object: Identifier[303,310] name="console"
        property: Identifier[311,314] name="log"
      arguments: CallExpression[315,322]
        callee: Identifier[315,320] name="inner"
  body[7]: IfStatement[326,380]
    test: Literal[330,331] value=0 raw="0"
    consequent: BlockStatement[333,380]
      body[0]: VariableDeclaration[336,348] kind="let"
        declarations: VariableDeclarator[340,347]
          id: Identifier[340,347] name="blocked"
      body[1]: BlockStatement[350,378]
        body: FunctionDeclaration[354,375]
          id: Identifier[363,370] name="blocked"
          body: BlockStatement[373,375]
  body[8]: ExpressionStatement[381,409]
    expression: CallExpression[381,408]
      callee: MemberExpression[381,392]
        object: Identifier[381,388] name="console"
        property: Identifier[389,392] name="log"
      arguments: UnaryExpression[393,407] prefix operator="typeof"
        argument: Identifier[400,407] name="blocked"
  body[9]: IfStatement[411,448]
    test: Literal[415,416] value=0 raw="0"
    consequent: BlockStatement[418,448]
      body: FunctionDeclaration[421,446] async
        id: Identifier[436,441] name="later"
        body: BlockStatement[444,446]
  body[10]: ExpressionStatement[449,475]
    expression: CallExpression[449,474]
      callee: MemberExpression[449,460]
        object: Identifier[449,456] name="console"
        property: Identifier[457,460] name="log"
      arguments: UnaryExpression[461,473] prefix operator="typeof"
        argument: Identifier[468,473] name="later"
```

## prints {"mode":"beautify"}: code

```
const OFF = false;
if (OFF) {
  console.log("unreachable");
  var kept;
  function hoisted() {}
}
console.log(typeof kept, typeof hoisted);

if (1) console.log("taken"); else {
  function other() {}
}
console.log(typeof other);

function inner() {
  if (0) {
    function local() {}
  }
  return typeof local;
}
console.log(inner());

if (0) {
  let blocked;
  {
    function blocked() {}
  }
}
console.log(typeof blocked);

if (0) {
  async function later() {}
}
console.log(typeof later);
```

## prints {"mode":"minify"}: code

```
const OFF=false;if(OFF){console.log("unreachable");var kept;function hoisted(){}}console.log(typeof kept,typeof hoisted);if(1)console.log("taken");else{function other(){}}console.log(typeof other);function inner(){if(0){function local(){}}return typeof local}console.log(inner());if(0){let blocked;{function blocked(){}}}console.log(typeof blocked);if(0){async function later(){}}console.log(typeof later);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var o;console.log("undefined",typeof o);console.log("taken");var e;console.log(typeof e),console.log(function(){var o;return typeof o}()),console.log(typeof blocked),console.log(typeof later);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const OFF=!1;var kept,hoisted;console.log(typeof kept,typeof hoisted);console.log("taken");var other;console.log(typeof other);function inner(){var local;return typeof local}console.log(inner()),console.log(typeof blocked),console.log(typeof later);
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
var hoisted;console.log("undefined",typeof hoisted);console.log("taken");var other;console.log(typeof other);function inner(){var local;return typeof local}console.log(inner()),console.log(typeof blocked),console.log(typeof later);
```

## prints {"mode":"copy"}: code

```
const OFF = false;
if (OFF) {
	console.log("unreachable");
	var kept;
	function hoisted() {}
}
console.log(typeof kept, typeof hoisted);

if (1) console.log("taken");
else {
	function other() {}
}
console.log(typeof other);

function inner() {
	if (0) {
		function local() {}
	}
	return typeof local;
}
console.log(inner());

if (0) {
	let blocked;
	{
		function blocked() {}
	}
}
console.log(typeof blocked);

if (0) {
	async function later() {}
}
console.log(typeof later);

```
