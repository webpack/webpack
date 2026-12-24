## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] name[47,53] ([53,54] name[54,59] )[59,60] )[60,61] ;[61,62] return[64,70] name[71,76] ;[76,77] }[78,79] function[80,88] name[89,95] ([95,96] )[96,97] {[98,99] name[101,104] name[105,109] =[110,111] name[112,116] ([116,117] string[117,123|118,122]="held" )[123,124] ,[124,125] name[128,132] =[133,134] num[135,136] ;[136,137] name[139,143] ,[143,144] ([145,146] name[146,150] =[151,152] [[153,154] name[154,158] ][158,159] )[159,160] ;[160,161] name[163,167] ([167,168] name[168,172] )[172,173] ;[173,174] }[175,176] function[177,185] name[186,191] ([191,192] )[192,193] {[194,195] var[197,200] name[201,205] =[206,207] name[208,212] ([212,213] string[213,220|214,219]="named" )[220,221] ,[221,222] name[225,230] =[231,232] [[233,234] name[234,238] ][238,239] ;[239,240] name[242,246] ,[246,247] ([248,249] name[249,254] =[255,256] name[257,261] )[261,262] ;[262,263] name[265,269] ([269,270] name[270,275] )[275,276] ;[276,277] }[278,279] name[280,286] ([286,287] )[287,288] ;[288,289] name[290,295] ([295,296] )[296,297] ;[297,298] name[299,306] .[306,307] name[307,310] ([310,311] name[311,314] .[314,315] name[315,319] ([319,320] )[320,321] )[321,322] ;[322,323] end=324
```

## parses: tree

```
Program[0,324] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,79]
    id: Identifier[23,27] name="note"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,79]
      body[0]: ExpressionStatement[38,62]
        expression: CallExpression[38,61]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: CallExpression[47,60]
            callee: Identifier[47,53] name="String"
            arguments: Identifier[54,59] name="value"
      body[1]: ReturnStatement[64,77]
        argument: Identifier[71,76] name="value"
  body[2]: FunctionDeclaration[80,176]
    id: Identifier[89,95] name="listed"
    body: BlockStatement[98,176]
      body[0]: VariableDeclaration[101,137] kind="let"
        declarations[0]: VariableDeclarator[105,124]
          id: Identifier[105,109] name="held"
          init: CallExpression[112,124]
            callee: Identifier[112,116] name="note"
            arguments: Literal[117,123] value="held" raw="\"held\""
        declarations[1]: VariableDeclarator[128,136]
          id: Identifier[128,132] name="list"
          init: Literal[135,136] value=1 raw="1"
      body[1]: ExpressionStatement[139,161]
        expression: SequenceExpression[139,160]
          expressions[0]: Identifier[139,143] name="held"
          expressions[1]: AssignmentExpression[146,159] operator="="
            left: Identifier[146,150] name="list"
            right: ArrayExpression[153,159]
              elements: Identifier[154,158] name="held"
      body[2]: ExpressionStatement[163,174]
        expression: CallExpression[163,173]
          callee: Identifier[163,167] name="note"
          arguments: Identifier[168,172] name="list"
  body[3]: FunctionDeclaration[177,279]
    id: Identifier[186,191] name="named"
    body: BlockStatement[194,279]
      body[0]: VariableDeclaration[197,240] kind="var"
        declarations[0]: VariableDeclarator[201,221]
          id: Identifier[201,205] name="held"
          init: CallExpression[208,221]
            callee: Identifier[208,212] name="note"
            arguments: Literal[213,220] value="named" raw="\"named\""
        declarations[1]: VariableDeclarator[225,239]
          id: Identifier[225,230] name="other"
          init: ArrayExpression[233,239]
            elements: Identifier[234,238] name="held"
      body[1]: ExpressionStatement[242,263]
        expression: SequenceExpression[242,262]
          expressions[0]: Identifier[242,246] name="held"
          expressions[1]: AssignmentExpression[249,261] operator="="
            left: Identifier[249,254] name="other"
            right: Identifier[257,261] name="held"
      body[2]: ExpressionStatement[265,277]
        expression: CallExpression[265,276]
          callee: Identifier[265,269] name="note"
          arguments: Identifier[270,275] name="other"
  body[4]: ExpressionStatement[280,289]
    expression: CallExpression[280,288]
      callee: Identifier[280,286] name="listed"
  body[5]: ExpressionStatement[290,298]
    expression: CallExpression[290,297]
      callee: Identifier[290,295] name="named"
  body[6]: ExpressionStatement[299,323]
    expression: CallExpression[299,322]
      callee: MemberExpression[299,310]
        object: Identifier[299,306] name="console"
        property: Identifier[307,310] name="log"
      arguments: CallExpression[311,321]
        callee: MemberExpression[311,319]
          object: Identifier[311,314] name="log"
          property: Identifier[315,319] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(value) {
  log.push(String(value));
  return value;
}
function listed() {
  let held = note("held"), list = 1;
  held, list = [held];
  note(list);
}
function named() {
  var held = note("named"), other = [held];
  held, other = held;
  note(other);
}
listed();
named();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function note(value){log.push(String(value));return value}function listed(){let held=note("held"),list=1;held,list=[held];note(list)}function named(){var held=note("named"),other=[held];held,other=held;note(other)}listed();named();console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function note(e){return log.push(String(e)),e}function listed(){let e=note("held"),l=1;l=[e],note(l)}function named(){var e=note("named");note(e)}listed(),named(),console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function note(value){return log.push(String(value)),value}{let held=note("held");note([held])}var held=note("named");note(held),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function note(value) {
	log.push(String(value));
	return value;
}
function listed() {
	let held = note("held"),
		list = 1;
	held, (list = [held]);
	note(list);
}
function named() {
	var held = note("named"),
		other = [held];
	held, (other = held);
	note(other);
}
listed();
named();
console.log(log.join());

```
