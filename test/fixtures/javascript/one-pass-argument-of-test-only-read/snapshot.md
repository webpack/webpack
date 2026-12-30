## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] name[30,31] )[31,32] {[33,34] if[36,38] ([39,40] name[40,41] )[41,42] {[43,44] }[46,47] name[49,52] .[52,53] name[53,57] ([57,58] string[58,66|59,65]="tested" )[66,67] ;[67,68] }[69,70] function[71,79] name[80,87] ([87,88] name[88,89] )[89,90] {[91,92] if[94,96] ([97,98] name[98,99] )[99,100] {[101,102] }[104,105] name[107,110] .[110,111] name[111,115] ([115,116] name[116,125] .[125,126] name[126,132] )[132,133] ;[133,134] }[135,136] function[137,145] name[146,152] ([152,153] )[153,154] {[155,156] name[158,161] .[161,162] name[162,166] ([166,167] string[167,175|168,174]="effect" )[175,176] ;[176,177] return[179,185] num[186,187] ;[187,188] }[189,190] name[191,197] ([197,198] num[198,199] )[199,200] ;[200,201] name[202,208] ([208,209] name[209,215] ([215,216] )[216,217] )[217,218] ;[218,219] name[220,227] ([227,228] num[228,229] )[229,230] ;[230,231] name[232,235] .[235,236] name[236,240] ([240,241] name[241,247] .[247,248] name[248,254] )[254,255] ;[255,256] name[257,264] .[264,265] name[265,268] ([268,269] name[269,272] .[272,273] name[273,277] ([277,278] )[278,279] )[279,280] ;[280,281] end=282
```

## parses: tree

```
Program[0,282] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,70]
    id: Identifier[23,29] name="tested"
    params: Identifier[30,31] name="x"
    body: BlockStatement[33,70]
      body[0]: IfStatement[36,47]
        test: Identifier[40,41] name="x"
        consequent: BlockStatement[43,47]
      body[1]: ExpressionStatement[49,68]
        expression: CallExpression[49,67]
          callee: MemberExpression[49,57]
            object: Identifier[49,52] name="log"
            property: Identifier[53,57] name="push"
          arguments: Literal[58,66] value="tested" raw="\"tested\""
  body[2]: FunctionDeclaration[71,136]
    id: Identifier[80,87] name="counted"
    params: Identifier[88,89] name="x"
    body: BlockStatement[91,136]
      body[0]: IfStatement[94,105]
        test: Identifier[98,99] name="x"
        consequent: BlockStatement[101,105]
      body[1]: ExpressionStatement[107,134]
        expression: CallExpression[107,133]
          callee: MemberExpression[107,115]
            object: Identifier[107,110] name="log"
            property: Identifier[111,115] name="push"
          arguments: MemberExpression[116,132]
            object: Identifier[116,125] name="arguments"
            property: Identifier[126,132] name="length"
  body[3]: FunctionDeclaration[137,190]
    id: Identifier[146,152] name="effect"
    body: BlockStatement[155,190]
      body[0]: ExpressionStatement[158,177]
        expression: CallExpression[158,176]
          callee: MemberExpression[158,166]
            object: Identifier[158,161] name="log"
            property: Identifier[162,166] name="push"
          arguments: Literal[167,175] value="effect" raw="\"effect\""
      body[1]: ReturnStatement[179,188]
        argument: Literal[186,187] value=1 raw="1"
  body[4]: ExpressionStatement[191,201]
    expression: CallExpression[191,200]
      callee: Identifier[191,197] name="tested"
      arguments: Literal[198,199] value=1 raw="1"
  body[5]: ExpressionStatement[202,219]
    expression: CallExpression[202,218]
      callee: Identifier[202,208] name="tested"
      arguments: CallExpression[209,217]
        callee: Identifier[209,215] name="effect"
  body[6]: ExpressionStatement[220,231]
    expression: CallExpression[220,230]
      callee: Identifier[220,227] name="counted"
      arguments: Literal[228,229] value=1 raw="1"
  body[7]: ExpressionStatement[232,256]
    expression: CallExpression[232,255]
      callee: MemberExpression[232,240]
        object: Identifier[232,235] name="log"
        property: Identifier[236,240] name="push"
      arguments: MemberExpression[241,254]
        object: Identifier[241,247] name="tested"
        property: Identifier[248,254] name="length"
  body[8]: ExpressionStatement[257,281]
    expression: CallExpression[257,280]
      callee: MemberExpression[257,268]
        object: Identifier[257,264] name="console"
        property: Identifier[265,268] name="log"
      arguments: CallExpression[269,279]
        callee: MemberExpression[269,277]
          object: Identifier[269,272] name="log"
          property: Identifier[273,277] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function tested(x) {
  if (x) {}
  log.push("tested");
}
function counted(x) {
  if (x) {}
  log.push(arguments.length);
}
function effect() {
  log.push("effect");
  return 1;
}
tested(1);
tested(effect());
counted(1);
log.push(tested.length);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function tested(x){if(x){}log.push("tested")}function counted(x){if(x){}log.push(arguments.length)}function effect(){log.push("effect");return 1}tested(1);tested(effect());counted(1);log.push(tested.length);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function tested(x){log.push("tested")}function counted(x){log.push(arguments.length)}function effect(){return log.push("effect"),1}tested(1),tested(effect()),counted(1),log.push(1),console.log(log.join());
```

## prints {"mode":"minify","compress":{"passes":1},"mangle":{}}: code

```
var log=[];function tested(e){log.push("tested")}function counted(e){log.push(arguments.length)}function effect(){return log.push("effect"),1}tested(1),tested(effect()),counted(1),log.push(1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function tested(x) {
	if (x) {
	}
	log.push("tested");
}
function counted(x) {
	if (x) {
	}
	log.push(arguments.length);
}
function effect() {
	log.push("effect");
	return 1;
}
tested(1);
tested(effect());
counted(1);
log.push(tested.length);
console.log(log.join());

```
