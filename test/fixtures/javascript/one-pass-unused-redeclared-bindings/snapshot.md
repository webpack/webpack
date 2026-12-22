## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] var[21,24] name[25,30] ;[30,31] function[33,41] name[42,47] ([47,48] )[48,49] {[50,51] }[51,52] }[53,54] function[55,63] name[64,72] ([72,73] )[73,74] {[75,76] var[78,81] name[82,87] ;[87,88] var[90,93] name[94,99] ;[99,100] }[101,102] function[103,111] name[112,119] ([119,120] )[120,121] {[122,123] var[125,128] name[129,134] =[135,136] name[137,144] .[144,145] name[145,148] ([148,149] string[149,156|150,155]="first" )[156,157] ;[157,158] function[160,168] name[169,174] ([174,175] )[175,176] {[177,178] }[178,179] var[181,184] name[185,190] =[191,192] name[193,200] .[200,201] name[201,204] ([204,205] string[205,211|206,210]="last" )[211,212] ;[212,213] }[214,215] function[216,224] name[225,229] ([229,230] )[230,231] {[232,233] var[235,238] name[239,244] ;[244,245] function[247,255] name[256,261] ([261,262] )[262,263] {[264,265] return[268,274] string[275,281|276,280]="kept" ;[281,282] }[284,285] name[287,294] .[294,295] name[295,298] ([298,299] name[299,303] ([303,304] string[304,313|305,312]="value()" )[313,314] )[314,315] ;[315,316] }[317,318] name[319,325] ([325,326] )[326,327] ;[327,328] name[329,337] ([337,338] )[338,339] ;[339,340] name[341,348] ([348,349] )[349,350] ;[350,351] name[352,356] ([356,357] )[357,358] ;[358,359] end=360
```

## parses: tree

```
Program[0,360] sourceType="module"
  body[0]: FunctionDeclaration[0,54]
    id: Identifier[9,15] name="unused"
    body: BlockStatement[18,54]
      body[0]: VariableDeclaration[21,31] kind="var"
        declarations: VariableDeclarator[25,30]
          id: Identifier[25,30] name="value"
      body[1]: FunctionDeclaration[33,52]
        id: Identifier[42,47] name="value"
        body: BlockStatement[50,52]
  body[1]: FunctionDeclaration[55,102]
    id: Identifier[64,72] name="repeated"
    body: BlockStatement[75,102]
      body[0]: VariableDeclaration[78,88] kind="var"
        declarations: VariableDeclarator[82,87]
          id: Identifier[82,87] name="value"
      body[1]: VariableDeclaration[90,100] kind="var"
        declarations: VariableDeclarator[94,99]
          id: Identifier[94,99] name="value"
  body[2]: FunctionDeclaration[103,215]
    id: Identifier[112,119] name="effects"
    body: BlockStatement[122,215]
      body[0]: VariableDeclaration[125,158] kind="var"
        declarations: VariableDeclarator[129,157]
          id: Identifier[129,134] name="value"
          init: CallExpression[137,157]
            callee: MemberExpression[137,148]
              object: Identifier[137,144] name="console"
              property: Identifier[145,148] name="log"
            arguments: Literal[149,156] value="first" raw="\"first\""
      body[1]: FunctionDeclaration[160,179]
        id: Identifier[169,174] name="value"
        body: BlockStatement[177,179]
      body[2]: VariableDeclaration[181,213] kind="var"
        declarations: VariableDeclarator[185,212]
          id: Identifier[185,190] name="value"
          init: CallExpression[193,212]
            callee: MemberExpression[193,204]
              object: Identifier[193,200] name="console"
              property: Identifier[201,204] name="log"
            arguments: Literal[205,211] value="last" raw="\"last\""
  body[3]: FunctionDeclaration[216,318]
    id: Identifier[225,229] name="read"
    body: BlockStatement[232,318]
      body[0]: VariableDeclaration[235,245] kind="var"
        declarations: VariableDeclarator[239,244]
          id: Identifier[239,244] name="value"
      body[1]: FunctionDeclaration[247,285]
        id: Identifier[256,261] name="value"
        body: BlockStatement[264,285]
          body: ReturnStatement[268,282]
            argument: Literal[275,281] value="kept" raw="\"kept\""
      body[2]: ExpressionStatement[287,316]
        expression: CallExpression[287,315]
          callee: MemberExpression[287,298]
            object: Identifier[287,294] name="console"
            property: Identifier[295,298] name="log"
          arguments: CallExpression[299,314]
            callee: Identifier[299,303] name="eval"
            arguments: Literal[304,313] value="value()" raw="\"value()\""
  body[4]: ExpressionStatement[319,328]
    expression: CallExpression[319,327]
      callee: Identifier[319,325] name="unused"
  body[5]: ExpressionStatement[329,340]
    expression: CallExpression[329,339]
      callee: Identifier[329,337] name="repeated"
  body[6]: ExpressionStatement[341,351]
    expression: CallExpression[341,350]
      callee: Identifier[341,348] name="effects"
  body[7]: ExpressionStatement[352,359]
    expression: CallExpression[352,358]
      callee: Identifier[352,356] name="read"
```

## prints {"mode":"beautify"}: code

```
function unused() {
  var value;
  function value() {}
}
function repeated() {
  var value;
  var value;
}
function effects() {
  var value = console.log("first");
  function value() {}
  var value = console.log("last");
}
function read() {
  var value;
  function value() {
    return "kept";
  }
  console.log(eval("value()"));
}
unused();
repeated();
effects();
read();
```

## prints {"mode":"minify"}: code

```
function unused(){var value;function value(){}}function repeated(){var value;var value}function effects(){var value=console.log("first");function value(){}var value=console.log("last")}function read(){var value;function value(){return"kept"}console.log(eval("value()"))}unused();repeated();effects();read();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function unused(){}function repeated(){}function effects(){console.log("first"),console.log("last")}function read(){function value(){return"kept"}console.log(eval("value()"))}unused(),repeated(),effects(),read();
```

## prints {"mode":"copy"}: code

```
function unused() {
	var value;
	function value() {}
}
function repeated() {
	var value;
	var value;
}
function effects() {
	var value = console.log("first");
	function value() {}
	var value = console.log("last");
}
function read() {
	var value;
	function value() {
		return "kept";
	}
	console.log(eval("value()"));
}
unused();
repeated();
effects();
read();

```

## prints {"mode":"minify","compress":{"toplevel":true},"module":true,"mangle":false}: code

```
function unused(){}function repeated(){}function effects(){console.log("first"),console.log("last")}function read(){function value(){return"kept"}console.log(eval("value()"))}unused(),repeated(),effects(),read();
```
