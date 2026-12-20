## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] )[27,28] {[29,30] name[32,35] .[35,36] name[36,40] ([40,41] string[41,46|42,45]="bar" )[46,47] ;[47,48] }[49,50] function[51,59] name[60,63] ([63,64] )[64,65] {[66,67] for[69,72] ([73,74] var[74,77] name[78,79] ;[79,80] false[81,86] ;[86,87] )[88,89] {[90,91] var[94,97] name[98,101] ;[101,102] }[104,105] name[107,110] ([110,111] )[111,112] ;[112,113] name[115,118] .[118,119] name[119,123] ([123,124] string[124,133|125,132]="between" )[133,134] ;[134,135] while[137,142] ([143,144] false[144,149] )[149,150] {[151,152] var[155,158] name[159,165] ;[165,166] }[168,169] name[171,174] ([174,175] )[175,176] ;[176,177] }[178,179] name[180,183] ([183,184] )[184,185] ;[185,186] name[187,194] .[194,195] name[195,198] ([198,199] name[199,202] .[202,203] name[203,207] ([207,208] )[208,209] )[209,210] ;[210,211] end=212
```

## parses: tree

```
Program[0,212] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,50]
    id: Identifier[23,26] name="bar"
    body: BlockStatement[29,50]
      body: ExpressionStatement[32,48]
        expression: CallExpression[32,47]
          callee: MemberExpression[32,40]
            object: Identifier[32,35] name="log"
            property: Identifier[36,40] name="push"
          arguments: Literal[41,46] value="bar" raw="\"bar\""
  body[2]: FunctionDeclaration[51,179]
    id: Identifier[60,63] name="run"
    body: BlockStatement[66,179]
      body[0]: ForStatement[69,105]
        init: VariableDeclaration[74,79] kind="var"
          declarations: VariableDeclarator[78,79]
            id: Identifier[78,79] name="x"
        test: Literal[81,86] value=false raw="false"
        body: BlockStatement[90,105]
          body: VariableDeclaration[94,102] kind="var"
            declarations: VariableDeclarator[98,101]
              id: Identifier[98,101] name="moo"
      body[1]: ExpressionStatement[107,113]
        expression: CallExpression[107,112]
          callee: Identifier[107,110] name="bar"
      body[2]: ExpressionStatement[115,135]
        expression: CallExpression[115,134]
          callee: MemberExpression[115,123]
            object: Identifier[115,118] name="log"
            property: Identifier[119,123] name="push"
          arguments: Literal[124,133] value="between" raw="\"between\""
      body[3]: WhileStatement[137,169]
        test: Literal[144,149] value=false raw="false"
        body: BlockStatement[151,169]
          body: VariableDeclaration[155,166] kind="var"
            declarations: VariableDeclarator[159,165]
              id: Identifier[159,165] name="unused"
      body[4]: ExpressionStatement[171,177]
        expression: CallExpression[171,176]
          callee: Identifier[171,174] name="bar"
  body[3]: ExpressionStatement[180,186]
    expression: CallExpression[180,185]
      callee: Identifier[180,183] name="run"
  body[4]: ExpressionStatement[187,211]
    expression: CallExpression[187,210]
      callee: MemberExpression[187,198]
        object: Identifier[187,194] name="console"
        property: Identifier[195,198] name="log"
      arguments: CallExpression[199,209]
        callee: MemberExpression[199,207]
          object: Identifier[199,202] name="log"
          property: Identifier[203,207] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function bar() {
  log.push("bar");
}
function run() {
  for (var x; false;) {
    var moo;
  }
  bar();
  log.push("between");
  while (false) {
    var unused;
  }
  bar();
}
run();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function bar(){log.push("bar")}function run(){for(var x;false;){var moo}bar();log.push("between");while(false){var unused}bar()}run();console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function bar(){log.push("bar")}function run(){bar(),log.push("between"),bar()}run(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function bar() {
	log.push("bar");
}
function run() {
	for (var x; false; ) {
		var moo;
	}
	bar();
	log.push("between");
	while (false) {
		var unused;
	}
	bar();
}
run();
console.log(log.join());

```
