## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,32] )[32,33] {[34,35] name[37,40] .[40,41] name[41,45] ([45,46] name[46,50] )[50,51] ;[51,52] return[54,60] name[61,64] .[64,65] name[65,71] ;[71,72] }[73,74] function[75,83] name[84,90] ([90,91] name[91,95] )[95,96] {[97,98] if[100,102] ([103,104] ([104,105] name[105,109] ([109,110] string[110,117|111,116]="first" )[117,118] ,[118,119] name[120,124] )[124,125] )[125,126] name[127,131] ([131,132] string[132,137|133,136]="yes" )[137,138] ;[138,139] else[141,145] name[146,149] .[149,150] name[150,154] ([154,155] string[155,159|156,158]="no" )[159,160] ;[160,161] if[163,165] ([166,167] ([167,168] {[168,169] }[169,170] .[170,171] name[171,172] ,[172,173] name[174,178] )[178,179] )[179,180] name[181,184] .[184,185] name[185,189] ([189,190] string[190,197|191,196]="again" )[197,198] ;[198,199] else[201,205] name[206,210] ([210,211] string[211,218|212,217]="other" )[218,219] ;[219,220] }[221,222] name[223,229] ([229,230] num[230,231] )[231,232] ;[232,233] name[234,240] ([240,241] num[241,242] )[242,243] ;[243,244] name[245,252] .[252,253] name[253,256] ([256,257] name[257,260] .[260,261] name[261,265] ([265,266] )[266,267] )[267,268] ;[268,269] end=270
```

## parses: tree

```
Program[0,270] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,74]
    id: Identifier[23,27] name="step"
    params: Identifier[28,32] name="name"
    body: BlockStatement[34,74]
      body[0]: ExpressionStatement[37,52]
        expression: CallExpression[37,51]
          callee: MemberExpression[37,45]
            object: Identifier[37,40] name="log"
            property: Identifier[41,45] name="push"
          arguments: Identifier[46,50] name="name"
      body[1]: ReturnStatement[54,72]
        argument: MemberExpression[61,71]
          object: Identifier[61,64] name="log"
          property: Identifier[65,71] name="length"
  body[2]: FunctionDeclaration[75,222]
    id: Identifier[84,90] name="chosen"
    params: Identifier[91,95] name="flag"
    body: BlockStatement[97,222]
      body[0]: IfStatement[100,161]
        test: SequenceExpression[105,124]
          expressions[0]: CallExpression[105,118]
            callee: Identifier[105,109] name="step"
            arguments: Literal[110,117] value="first" raw="\"first\""
          expressions[1]: Identifier[120,124] name="flag"
        consequent: ExpressionStatement[127,139]
          expression: CallExpression[127,138]
            callee: Identifier[127,131] name="step"
            arguments: Literal[132,137] value="yes" raw="\"yes\""
        alternate: ExpressionStatement[146,161]
          expression: CallExpression[146,160]
            callee: MemberExpression[146,154]
              object: Identifier[146,149] name="log"
              property: Identifier[150,154] name="push"
            arguments: Literal[155,159] value="no" raw="\"no\""
      body[1]: IfStatement[163,220]
        test: SequenceExpression[168,178]
          expressions[0]: MemberExpression[168,172]
            object: ObjectExpression[168,170]
            property: Identifier[171,172] name="x"
          expressions[1]: Identifier[174,178] name="flag"
        consequent: ExpressionStatement[181,199]
          expression: CallExpression[181,198]
            callee: MemberExpression[181,189]
              object: Identifier[181,184] name="log"
              property: Identifier[185,189] name="push"
            arguments: Literal[190,197] value="again" raw="\"again\""
        alternate: ExpressionStatement[206,220]
          expression: CallExpression[206,219]
            callee: Identifier[206,210] name="step"
            arguments: Literal[211,218] value="other" raw="\"other\""
  body[3]: ExpressionStatement[223,233]
    expression: CallExpression[223,232]
      callee: Identifier[223,229] name="chosen"
      arguments: Literal[230,231] value=1 raw="1"
  body[4]: ExpressionStatement[234,244]
    expression: CallExpression[234,243]
      callee: Identifier[234,240] name="chosen"
      arguments: Literal[241,242] value=0 raw="0"
  body[5]: ExpressionStatement[245,269]
    expression: CallExpression[245,268]
      callee: MemberExpression[245,256]
        object: Identifier[245,252] name="console"
        property: Identifier[253,256] name="log"
      arguments: CallExpression[257,267]
        callee: MemberExpression[257,265]
          object: Identifier[257,260] name="log"
          property: Identifier[261,265] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function step(name) {
  log.push(name);
  return log.length;
}
function chosen(flag) {
  if (step("first"), flag) step("yes"); else log.push("no");
  if ({}.x, flag) log.push("again"); else step("other");
}
chosen(1);
chosen(0);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function step(name){log.push(name);return log.length}function chosen(flag){if(step("first"),flag)step("yes");else log.push("no");if({}.x,flag)log.push("again");else step("other")}chosen(1);chosen(0);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function step(name){return log.push(name),log.length}function chosen(flag){step("first"),flag?step("yes"):log.push("no"),flag?log.push("again"):step("other")}chosen(1),chosen(0),console.log(log.join());
```

## prints {"mode":"minify","compress":{"passes":1},"mangle":{}}: code

```
var log=[];function step(e){return log.push(e),log.length}function chosen(e){step("first"),e?step("yes"):log.push("no"),e?log.push("again"):step("other")}chosen(1),chosen(0),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function step(name) {
	log.push(name);
	return log.length;
}
function chosen(flag) {
	if ((step("first"), flag)) step("yes");
	else log.push("no");
	if (({}.x, flag)) log.push("again");
	else step("other");
}
chosen(1);
chosen(0);
console.log(log.join());

```
