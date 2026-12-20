## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] ,[15,16] name[17,18] )[18,19] {[20,21] if[23,25] ([26,27] ([27,28] name[28,35] .[35,36] name[36,39] ([39,40] name[40,41] )[41,42] ,[42,43] name[44,45] )[45,46] &&[47,49] name[50,57] .[57,58] name[58,61] ([61,62] name[62,63] )[63,64] )[64,65] name[66,73] .[73,74] name[74,77] ([77,78] string[78,84|79,83]="then" )[84,85] ;[85,86] while[88,93] ([94,95] ([95,96] name[96,103] .[103,104] name[104,107] ([107,108] name[108,109] )[109,110] ,[110,111] ++/--[112,114] name[114,115] )[115,116] ||[117,119] name[120,127] .[127,128] name[128,131] ([131,132] num[132,133] )[133,134] )[134,135] name[136,143] .[143,144] name[144,147] ([147,148] name[148,149] )[149,150] ;[150,151] for[153,156] ([157,158] ;[158,159] ([160,161] name[161,168] .[168,169] name[169,172] ([172,173] name[173,174] )[174,175] ,[175,176] name[177,178] )[178,179] ??[180,182] name[183,190] .[190,191] name[191,194] ([194,195] num[195,196] )[196,197] ;[197,198] )[199,200] name[201,202] =[203,204] null[205,209] ;[209,210] return[212,218] ([219,220] name[220,227] .[227,228] name[228,231] ([231,232] name[232,233] )[233,234] ,[234,235] name[236,237] )[237,238] &&[239,241] name[242,243] ;[243,244] }[245,246] name[247,254] .[254,255] name[255,258] ([258,259] name[259,263] ([263,264] num[264,265] ,[265,266] num[267,268] )[268,269] ,[269,270] name[271,275] ([275,276] num[276,277] ,[277,278] num[279,280] )[280,281] )[281,282] ;[282,283] end=284
```

## parses: tree

```
Program[0,284] sourceType="module"
  body[0]: FunctionDeclaration[0,246]
    id: Identifier[9,13] name="test"
    params[0]: Identifier[14,15] name="a"
    params[1]: Identifier[17,18] name="b"
    body: BlockStatement[20,246]
      body[0]: IfStatement[23,86]
        test: LogicalExpression[27,64] operator="&&"
          left: SequenceExpression[28,45]
            expressions[0]: CallExpression[28,42]
              callee: MemberExpression[28,39]
                object: Identifier[28,35] name="console"
                property: Identifier[36,39] name="log"
              arguments: Identifier[40,41] name="a"
            expressions[1]: Identifier[44,45] name="b"
          right: CallExpression[50,64]
            callee: MemberExpression[50,61]
              object: Identifier[50,57] name="console"
              property: Identifier[58,61] name="log"
            arguments: Identifier[62,63] name="b"
        consequent: ExpressionStatement[66,86]
          expression: CallExpression[66,85]
            callee: MemberExpression[66,77]
              object: Identifier[66,73] name="console"
              property: Identifier[74,77] name="log"
            arguments: Literal[78,84] value="then" raw="\"then\""
      body[1]: WhileStatement[88,151]
        test: LogicalExpression[95,134] operator="||"
          left: SequenceExpression[96,115]
            expressions[0]: CallExpression[96,110]
              callee: MemberExpression[96,107]
                object: Identifier[96,103] name="console"
                property: Identifier[104,107] name="log"
              arguments: Identifier[108,109] name="a"
            expressions[1]: UpdateExpression[112,115] prefix operator="--"
              argument: Identifier[114,115] name="b"
          right: CallExpression[120,134]
            callee: MemberExpression[120,131]
              object: Identifier[120,127] name="console"
              property: Identifier[128,131] name="log"
            arguments: Literal[132,133] value=0 raw="0"
        body: ExpressionStatement[136,151]
          expression: CallExpression[136,150]
            callee: MemberExpression[136,147]
              object: Identifier[136,143] name="console"
              property: Identifier[144,147] name="log"
            arguments: Identifier[148,149] name="b"
      body[2]: ForStatement[153,210]
        test: LogicalExpression[160,197] operator="??"
          left: SequenceExpression[161,178]
            expressions[0]: CallExpression[161,175]
              callee: MemberExpression[161,172]
                object: Identifier[161,168] name="console"
                property: Identifier[169,172] name="log"
              arguments: Identifier[173,174] name="a"
            expressions[1]: Identifier[177,178] name="b"
          right: CallExpression[183,197]
            callee: MemberExpression[183,194]
              object: Identifier[183,190] name="console"
              property: Identifier[191,194] name="log"
            arguments: Literal[195,196] value=1 raw="1"
        body: ExpressionStatement[201,210]
          expression: AssignmentExpression[201,209] operator="="
            left: Identifier[201,202] name="b"
            right: Literal[205,209] raw="null"
      body[3]: ReturnStatement[212,244]
        argument: LogicalExpression[219,243] operator="&&"
          left: SequenceExpression[220,237]
            expressions[0]: CallExpression[220,234]
              callee: MemberExpression[220,231]
                object: Identifier[220,227] name="console"
                property: Identifier[228,231] name="log"
              arguments: Identifier[232,233] name="a"
            expressions[1]: Identifier[236,237] name="b"
          right: Identifier[242,243] name="a"
  body[1]: ExpressionStatement[247,283]
    expression: CallExpression[247,282]
      callee: MemberExpression[247,258]
        object: Identifier[247,254] name="console"
        property: Identifier[255,258] name="log"
      arguments[0]: CallExpression[259,269]
        callee: Identifier[259,263] name="test"
        arguments[0]: Literal[264,265] value=1 raw="1"
        arguments[1]: Literal[267,268] value=2 raw="2"
      arguments[1]: CallExpression[271,281]
        callee: Identifier[271,275] name="test"
        arguments[0]: Literal[276,277] value=0 raw="0"
        arguments[1]: Literal[279,280] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function test(a, b) {
  if ((console.log(a), b) && console.log(b)) console.log("then");
  while ((console.log(a), --b) || console.log(0)) console.log(b);
  for (;(console.log(a), b) ?? console.log(1);) b = null;
  return (console.log(a), b) && a;
}
console.log(test(1, 2), test(0, 1));
```

## prints {"mode":"minify"}: code

```
function test(a,b){if((console.log(a),b)&&console.log(b))console.log("then");while((console.log(a),--b)||console.log(0))console.log(b);for(;(console.log(a),b)??console.log(1);)b=null;return(console.log(a),b)&&a}console.log(test(1,2),test(0,1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function test(a,b){for((console.log(a),b)&&console.log(b)&&console.log("then");console.log(a),--b||console.log(0);)console.log(b);for(;console.log(a),b??console.log(1);)b=null;return console.log(a),b&&a}console.log(test(1,2),test(0,1));
```

## prints {"mode":"copy"}: code

```
function test(a, b) {
	if ((console.log(a), b) && console.log(b)) console.log("then");
	while ((console.log(a), --b) || console.log(0)) console.log(b);
	for (; (console.log(a), b) ?? console.log(1); ) b = null;
	return (console.log(a), b) && a;
}
console.log(test(1, 2), test(0, 1));

```
