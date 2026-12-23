## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] function[24,32] name[33,37] ([37,38] )[38,39] {[40,41] return[44,50] name[51,56] .[56,57] name[57,62] ;[62,63] }[65,66] const[68,73] name[74,80] =[81,82] name[83,87] ([87,88] )[88,89] ;[89,90] return[92,98] {[99,100] name[101,106] :[106,107] name[108,114] }[115,116] ;[116,117] }[118,119] function[120,128] name[129,137] ([137,138] name[138,143] )[143,144] {[145,146] function[148,156] name[157,162] ([162,163] )[163,164] {[165,166] return[169,175] name[176,182] ([182,183] )[183,184] ;[184,185] }[187,188] function[190,198] name[199,205] ([205,206] )[206,207] {[208,209] return[212,218] name[219,224] ([224,225] )[225,226] ;[226,227] }[229,230] const[232,237] name[238,244] =[245,246] name[247,254] .[254,255] name[255,258] ([258,259] string[259,267|260,266]="effect" )[267,268] ;[268,269] return[271,277] name[278,282] ([282,283] name[283,288] )[288,289] ;[289,290] }[291,292] name[293,303] .[303,304] name[304,308] =[309,310] name[311,315] ;[315,316] name[317,327] .[327,328] name[328,336] =[337,338] name[339,347] ;[347,348] name[349,356] .[356,357] name[357,360] ([360,361] name[361,369] ([369,370] {[370,371] name[372,377] :[377,378] string[379,385|380,384]="live" }[386,387] )[387,388] .[388,389] name[389,394] )[394,395] ;[395,396] end=397
```

## parses: tree

```
Program[0,397] sourceType="module"
  body[0]: FunctionDeclaration[0,119]
    id: Identifier[9,13] name="make"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,119]
      body[0]: FunctionDeclaration[24,66]
        id: Identifier[33,37] name="read"
        body: BlockStatement[40,66]
          body: ReturnStatement[44,63]
            argument: MemberExpression[51,62]
              object: Identifier[51,56] name="value"
              property: Identifier[57,62] name="value"
      body[1]: VariableDeclaration[68,90] kind="const"
        declarations: VariableDeclarator[74,89]
          id: Identifier[74,80] name="result"
          init: CallExpression[83,89]
            callee: Identifier[83,87] name="read"
      body[2]: ReturnStatement[92,117]
        argument: ObjectExpression[99,116]
          properties: Property[101,114] kind="init"
            key: Identifier[101,106] name="value"
            value: Identifier[108,114] name="result"
  body[1]: FunctionDeclaration[120,292]
    id: Identifier[129,137] name="logValue"
    params: Identifier[138,143] name="value"
    body: BlockStatement[145,292]
      body[0]: FunctionDeclaration[148,188]
        id: Identifier[157,162] name="first"
        body: BlockStatement[165,188]
          body: ReturnStatement[169,185]
            argument: CallExpression[176,184]
              callee: Identifier[176,182] name="second"
      body[1]: FunctionDeclaration[190,230]
        id: Identifier[199,205] name="second"
        body: BlockStatement[208,230]
          body: ReturnStatement[212,227]
            argument: CallExpression[219,226]
              callee: Identifier[219,224] name="first"
      body[2]: VariableDeclaration[232,269] kind="const"
        declarations: VariableDeclarator[238,268]
          id: Identifier[238,244] name="effect"
          init: CallExpression[247,268]
            callee: MemberExpression[247,258]
              object: Identifier[247,254] name="console"
              property: Identifier[255,258] name="log"
            arguments: Literal[259,267] value="effect" raw="\"effect\""
      body[3]: ReturnStatement[271,290]
        argument: CallExpression[278,289]
          callee: Identifier[278,282] name="make"
          arguments: Identifier[283,288] name="value"
  body[2]: ExpressionStatement[293,316]
    expression: AssignmentExpression[293,315] operator="="
      left: MemberExpression[293,308]
        object: Identifier[293,303] name="globalThis"
        property: Identifier[304,308] name="make"
      right: Identifier[311,315] name="make"
  body[3]: ExpressionStatement[317,348]
    expression: AssignmentExpression[317,347] operator="="
      left: MemberExpression[317,336]
        object: Identifier[317,327] name="globalThis"
        property: Identifier[328,336] name="logValue"
      right: Identifier[339,347] name="logValue"
  body[4]: ExpressionStatement[349,396]
    expression: CallExpression[349,395]
      callee: MemberExpression[349,360]
        object: Identifier[349,356] name="console"
        property: Identifier[357,360] name="log"
      arguments: MemberExpression[361,394]
        object: CallExpression[361,388]
          callee: Identifier[361,369] name="logValue"
          arguments: ObjectExpression[370,387]
            properties: Property[372,385] kind="init"
              key: Identifier[372,377] name="value"
              value: Literal[379,385] value="live" raw="\"live\""
        property: Identifier[389,394] name="value"
```

## prints {"mode":"beautify"}: code

```
function make(value) {
  function read() {
    return value.value;
  }
  const result = read();
  return { value: result };
}
function logValue(value) {
  function first() {
    return second();
  }
  function second() {
    return first();
  }
  const effect = console.log("effect");
  return make(value);
}
globalThis.make = make;
globalThis.logValue = logValue;
console.log(logValue({ value: "live" }).value);
```

## prints {"mode":"minify"}: code

```
function make(value){function read(){return value.value}const result=read();return{value:result}}function logValue(value){function first(){return second()}function second(){return first()}const effect=console.log("effect");return make(value)}globalThis.make=make;globalThis.logValue=logValue;console.log(logValue({value:"live"}).value);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function make(value){return{value:value.value}}function logValue(value){return console.log("effect"),make(value)}globalThis.make=make,globalThis.logValue=logValue,console.log(logValue({value:"live"}).value);
```

## prints {"mode":"copy"}: code

```
function make(value) {
	function read() {
		return value.value;
	}
	const result = read();
	return { value: result };
}
function logValue(value) {
	function first() {
		return second();
	}
	function second() {
		return first();
	}
	const effect = console.log("effect");
	return make(value);
}
globalThis.make = make;
globalThis.logValue = logValue;
console.log(logValue({ value: "live" }).value);

```
