## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,19] =[20,21] num[22,23] ;[23,24] function[25,33] name[34,38] ([38,39] )[39,40] {[41,42] name[44,47] .[47,48] name[48,52] ([52,53] name[53,54] )[54,55] ;[55,56] }[57,58] for[59,62] ([63,64] ;[64,65] !/~[66,67] ([67,68] ([68,69] name[69,73] ([73,74] )[74,75] ,[75,76] name[77,78] )[78,79] &&[80,82] name[83,84] ++/--[84,86] </>/<=/>=[87,88] num[89,90] )[90,91] ;[91,92] )[93,94] name[95,98] .[98,99] name[99,103] ([103,104] string[104,111|105,110]="never" )[111,112] ;[112,113] name[114,115] =[116,117] num[118,119] ;[119,120] for[121,124] ([125,126] ;[126,127] ([128,129] name[129,133] ([133,134] )[134,135] ,[135,136] name[137,138] )[138,139] &&[140,142] name[143,144] ++/--[144,146] </>/<=/>=[147,148] num[149,150] ;[150,151] )[152,153] name[154,157] .[157,158] name[158,162] ([162,163] string[163,169|164,168]="body" )[169,170] ;[170,171] var[172,175] name[176,177] =[178,179] string[180,186|181,185]="FAIL" ,[186,187] name[189,190] ;[190,191] for[192,195] ([196,197] ;[197,198] ([199,200] name[200,201] =[202,203] string[204,210|205,209]="PASS" ,[210,211] ++/--[212,214] name[214,215] )[215,216] &&[217,219] string[220,226|221,225]="PASS" ==/!=/===/!==[227,229] name[230,231] ;[231,232] )[233,234] ;[234,235] name[236,243] .[243,244] name[244,247] ([247,248] name[248,251] .[251,252] name[252,256] ([256,257] )[257,258] ,[258,259] name[260,261] ,[261,262] name[263,264] )[264,265] ;[265,266] end=267
```

## parses: tree

```
Program[0,267] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,24] kind="var"
    declarations: VariableDeclarator[18,23]
      id: Identifier[18,19] name="n"
      init: Literal[22,23] value=3 raw="3"
  body[2]: FunctionDeclaration[25,58]
    id: Identifier[34,38] name="tick"
    body: BlockStatement[41,58]
      body: ExpressionStatement[44,56]
        expression: CallExpression[44,55]
          callee: MemberExpression[44,52]
            object: Identifier[44,47] name="log"
            property: Identifier[48,52] name="push"
          arguments: Identifier[53,54] name="n"
  body[3]: ForStatement[59,113]
    test: UnaryExpression[66,91] prefix operator="!"
      argument: LogicalExpression[68,90] operator="&&"
        left: SequenceExpression[69,78]
          expressions[0]: CallExpression[69,75]
            callee: Identifier[69,73] name="tick"
          expressions[1]: Identifier[77,78] name="n"
        right: BinaryExpression[83,90] operator=">"
          left: UpdateExpression[83,86] operator="--"
            argument: Identifier[83,84] name="n"
          right: Literal[89,90] value=1 raw="1"
    body: ExpressionStatement[95,113]
      expression: CallExpression[95,112]
        callee: MemberExpression[95,103]
          object: Identifier[95,98] name="log"
          property: Identifier[99,103] name="push"
        arguments: Literal[104,111] value="never" raw="\"never\""
  body[4]: ExpressionStatement[114,120]
    expression: AssignmentExpression[114,119] operator="="
      left: Identifier[114,115] name="n"
      right: Literal[118,119] value=3 raw="3"
  body[5]: ForStatement[121,171]
    test: LogicalExpression[128,150] operator="&&"
      left: SequenceExpression[129,138]
        expressions[0]: CallExpression[129,135]
          callee: Identifier[129,133] name="tick"
        expressions[1]: Identifier[137,138] name="n"
      right: BinaryExpression[143,150] operator=">"
        left: UpdateExpression[143,146] operator="--"
          argument: Identifier[143,144] name="n"
        right: Literal[149,150] value=1 raw="1"
    body: ExpressionStatement[154,171]
      expression: CallExpression[154,170]
        callee: MemberExpression[154,162]
          object: Identifier[154,157] name="log"
          property: Identifier[158,162] name="push"
        arguments: Literal[163,169] value="body" raw="\"body\""
  body[6]: VariableDeclaration[172,191] kind="var"
    declarations[0]: VariableDeclarator[176,186]
      id: Identifier[176,177] name="a"
      init: Literal[180,186] value="FAIL" raw="\"FAIL\""
    declarations[1]: VariableDeclarator[189,190]
      id: Identifier[189,190] name="b"
  body[7]: ForStatement[192,235]
    test: LogicalExpression[199,231] operator="&&"
      left: SequenceExpression[200,215]
        expressions[0]: AssignmentExpression[200,210] operator="="
          left: Identifier[200,201] name="a"
          right: Literal[204,210] value="PASS" raw="\"PASS\""
        expressions[1]: UpdateExpression[212,215] prefix operator="--"
          argument: Identifier[214,215] name="b"
      right: BinaryExpression[220,231] operator="=="
        left: Literal[220,226] value="PASS" raw="\"PASS\""
        right: Identifier[230,231] name="b"
    body: EmptyStatement[234,235]
  body[8]: ExpressionStatement[236,266]
    expression: CallExpression[236,265]
      callee: MemberExpression[236,247]
        object: Identifier[236,243] name="console"
        property: Identifier[244,247] name="log"
      arguments[0]: CallExpression[248,258]
        callee: MemberExpression[248,256]
          object: Identifier[248,251] name="log"
          property: Identifier[252,256] name="join"
      arguments[1]: Identifier[260,261] name="a"
      arguments[2]: Identifier[263,264] name="b"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var n = 3;
function tick() {
  log.push(n);
}
for (;!((tick(), n) && n-- > 1);) log.push("never");
n = 3;
for (;(tick(), n) && n-- > 1;) log.push("body");
var a = "FAIL", b;
for (;(a = "PASS", --b) && "PASS" == b;) ;
console.log(log.join(), a, b);
```

## prints {"mode":"minify"}: code

```
var log=[];var n=3;function tick(){log.push(n)}for(;!((tick(),n)&&n-- >1);)log.push("never");n=3;for(;(tick(),n)&&n-- >1;)log.push("body");var a="FAIL",b;for(;(a="PASS",--b)&&"PASS"==b;);console.log(log.join(),a,b);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],n=3;function tick(){log.push(n)}for(;tick(),!(n&&n-- >1);)log.push("never");for(n=3;tick(),n&&n-- >1;)log.push("body");for(var a="FAIL",b;a="PASS",--b&&"PASS"==b;);console.log(log.join(),a,b);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[],n=3;function tick(){log.push(n)}for(;tick(),!(n&&n-- >1);)log.push(`never`);for(n=3;tick(),n&&n-- >1;)log.push(`body`);for(var a=`FAIL`,b;(a=`PASS`,--b)&&`PASS`==b;);console.log(log.join(),a,b);
```

## prints {"mode":"copy"}: code

```
var log = [];
var n = 3;
function tick() {
	log.push(n);
}
for (; !((tick(), n) && n-- > 1); ) log.push("never");
n = 3;
for (; (tick(), n) && n-- > 1; ) log.push("body");
var a = "FAIL",
	b;
for (; (a = "PASS", --b) && "PASS" == b; );
console.log(log.join(), a, b);

```
