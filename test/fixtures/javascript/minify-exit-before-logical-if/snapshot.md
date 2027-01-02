## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,33] ([33,34] name[34,35] ,[35,36] name[37,38] )[38,39] {[40,41] if[43,45] ([46,47] name[47,48] )[48,49] return[50,56] ;[56,57] if[59,61] ([62,63] name[63,64] )[64,65] name[66,69] .[69,70] name[70,74] ([74,75] string[75,78|76,77]="x" )[78,79] ;[79,80] }[81,82] function[83,91] name[92,106] ([106,107] name[107,108] ,[108,109] name[110,111] )[111,112] {[113,114] if[116,118] ([119,120] name[120,121] )[121,122] return[123,129] ;[129,130] if[132,134] ([135,136] name[136,137] )[137,138] name[139,142] .[142,143] name[143,149] =[150,151] num[152,153] ;[153,154] }[155,156] name[157,167] ([167,168] num[168,169] ,[169,170] num[171,172] )[172,173] ;[173,174] name[175,185] ([185,186] num[186,187] ,[187,188] num[189,190] )[190,191] ;[191,192] name[193,207] ([207,208] num[208,209] ,[209,210] num[211,212] )[212,213] ;[213,214] name[215,222] .[222,223] name[223,226] ([226,227] name[227,230] .[230,231] name[231,235] ([235,236] )[236,237] )[237,238] ;[238,239] end=240
```

## parses: tree

```
Program[0,240] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,82]
    id: Identifier[23,33] name="exitThenIf"
    params[0]: Identifier[34,35] name="t"
    params[1]: Identifier[37,38] name="u"
    body: BlockStatement[40,82]
      body[0]: IfStatement[43,57]
        test: Identifier[47,48] name="t"
        consequent: ReturnStatement[50,57]
      body[1]: IfStatement[59,80]
        test: Identifier[63,64] name="u"
        consequent: ExpressionStatement[66,80]
          expression: CallExpression[66,79]
            callee: MemberExpression[66,74]
              object: Identifier[66,69] name="log"
              property: Identifier[70,74] name="push"
            arguments: Literal[75,78] value="x" raw="\"x\""
  body[2]: FunctionDeclaration[83,156]
    id: Identifier[92,106] name="exitThenAssign"
    params[0]: Identifier[107,108] name="t"
    params[1]: Identifier[110,111] name="u"
    body: BlockStatement[113,156]
      body[0]: IfStatement[116,130]
        test: Identifier[120,121] name="t"
        consequent: ReturnStatement[123,130]
      body[1]: IfStatement[132,154]
        test: Identifier[136,137] name="u"
        consequent: ExpressionStatement[139,154]
          expression: AssignmentExpression[139,153] operator="="
            left: MemberExpression[139,149]
              object: Identifier[139,142] name="log"
              property: Identifier[143,149] name="length"
            right: Literal[152,153] value=0 raw="0"
  body[3]: ExpressionStatement[157,174]
    expression: CallExpression[157,173]
      callee: Identifier[157,167] name="exitThenIf"
      arguments[0]: Literal[168,169] value=0 raw="0"
      arguments[1]: Literal[171,172] value=1 raw="1"
  body[4]: ExpressionStatement[175,192]
    expression: CallExpression[175,191]
      callee: Identifier[175,185] name="exitThenIf"
      arguments[0]: Literal[186,187] value=1 raw="1"
      arguments[1]: Literal[189,190] value=1 raw="1"
  body[5]: ExpressionStatement[193,214]
    expression: CallExpression[193,213]
      callee: Identifier[193,207] name="exitThenAssign"
      arguments[0]: Literal[208,209] value=0 raw="0"
      arguments[1]: Literal[211,212] value=0 raw="0"
  body[6]: ExpressionStatement[215,239]
    expression: CallExpression[215,238]
      callee: MemberExpression[215,226]
        object: Identifier[215,222] name="console"
        property: Identifier[223,226] name="log"
      arguments: CallExpression[227,237]
        callee: MemberExpression[227,235]
          object: Identifier[227,230] name="log"
          property: Identifier[231,235] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function exitThenIf(t, u) {
  if (t) return;
  if (u) log.push("x");
}
function exitThenAssign(t, u) {
  if (t) return;
  if (u) log.length = 0;
}
exitThenIf(0, 1);
exitThenIf(1, 1);
exitThenAssign(0, 0);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function exitThenIf(t,u){if(t)return;if(u)log.push("x")}function exitThenAssign(t,u){if(t)return;if(u)log.length=0}exitThenIf(0,1);exitThenIf(1,1);exitThenAssign(0,0);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function exitThenIf(n,e){n||e&&log.push("x")}function exitThenAssign(n,e){if(!n&&e)log.length=0}exitThenIf(0,1),exitThenIf(1,1),exitThenAssign(0,0),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function exitThenIf(t, u) {
	if (t) return;
	if (u) log.push("x");
}
function exitThenAssign(t, u) {
	if (t) return;
	if (u) log.length = 0;
}
exitThenIf(0, 1);
exitThenIf(1, 1);
exitThenAssign(0, 0);
console.log(log.join());

```
