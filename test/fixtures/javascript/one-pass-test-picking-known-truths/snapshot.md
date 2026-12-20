## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] name[30,34] )[34,35] {[36,37] if[39,41] ([42,43] name[43,47] ?[48,49] num[50,51] :[52,53] num[54,55] )[55,56] name[57,60] .[60,61] name[61,65] ([65,66] string[66,71|67,70]="one" )[71,72] ;[72,73] if[75,77] ([78,79] name[79,83] ?[84,85] string[86,88|87,87]="" :[89,90] string[91,96|92,95]="set" )[96,97] name[98,101] .[101,102] name[102,106] ([106,107] string[107,114|108,113]="empty" )[114,115] ;[115,116] }[117,118] function[119,127] name[128,134] ([134,135] name[135,140] )[140,141] {[142,143] while[145,150] ([151,152] name[152,157] </>/<=/>=[158,159] num[160,161] ?[162,163] true[164,168] :[169,170] num[171,172] )[172,173] name[174,179] ++/--[179,181] ;[181,182] return[184,190] name[191,196] ;[196,197] }[198,199] function[200,208] name[209,215] ([215,216] name[216,220] )[220,221] {[222,223] if[225,227] ([228,229] name[229,233] ?[234,235] name[236,239] .[239,240] name[240,244] ([244,245] string[245,250|246,249]="ran" )[250,251] :[252,253] num[254,255] )[255,256] name[257,260] .[260,261] name[261,265] ([265,266] string[266,273|267,272]="after" )[273,274] ;[274,275] }[276,277] name[278,284] ([284,285] true[285,289] )[289,290] ;[290,291] name[292,298] ([298,299] num[299,300] )[300,301] ;[301,302] name[303,309] ([309,310] true[310,314] )[314,315] ;[315,316] name[317,324] .[324,325] name[325,328] ([328,329] name[329,335] ([335,336] num[336,337] )[337,338] ,[338,339] name[340,343] )[343,344] ;[344,345] end=346
```

## parses: tree

```
Program[0,346] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,118]
    id: Identifier[23,29] name="picked"
    params: Identifier[30,34] name="flag"
    body: BlockStatement[36,118]
      body[0]: IfStatement[39,73]
        test: ConditionalExpression[43,55]
          test: Identifier[43,47] name="flag"
          consequent: Literal[50,51] value=1 raw="1"
          alternate: Literal[54,55] value=0 raw="0"
        consequent: ExpressionStatement[57,73]
          expression: CallExpression[57,72]
            callee: MemberExpression[57,65]
              object: Identifier[57,60] name="log"
              property: Identifier[61,65] name="push"
            arguments: Literal[66,71] value="one" raw="\"one\""
      body[1]: IfStatement[75,116]
        test: ConditionalExpression[79,96]
          test: Identifier[79,83] name="flag"
          consequent: Literal[86,88] raw="\"\""
          alternate: Literal[91,96] value="set" raw="\"set\""
        consequent: ExpressionStatement[98,116]
          expression: CallExpression[98,115]
            callee: MemberExpression[98,106]
              object: Identifier[98,101] name="log"
              property: Identifier[102,106] name="push"
            arguments: Literal[107,114] value="empty" raw="\"empty\""
  body[2]: FunctionDeclaration[119,199]
    id: Identifier[128,134] name="looped"
    params: Identifier[135,140] name="count"
    body: BlockStatement[142,199]
      body[0]: WhileStatement[145,182]
        test: ConditionalExpression[152,172]
          test: BinaryExpression[152,161] operator=">"
            left: Identifier[152,157] name="count"
            right: Literal[160,161] value=0 raw="0"
          consequent: Literal[164,168] value=true raw="true"
          alternate: Literal[171,172] value=0 raw="0"
        body: ExpressionStatement[174,182]
          expression: UpdateExpression[174,181] operator="--"
            argument: Identifier[174,179] name="count"
      body[1]: ReturnStatement[184,197]
        argument: Identifier[191,196] name="count"
  body[3]: FunctionDeclaration[200,277]
    id: Identifier[209,215] name="called"
    params: Identifier[216,220] name="flag"
    body: BlockStatement[222,277]
      body: IfStatement[225,275]
        test: ConditionalExpression[229,255]
          test: Identifier[229,233] name="flag"
          consequent: CallExpression[236,251]
            callee: MemberExpression[236,244]
              object: Identifier[236,239] name="log"
              property: Identifier[240,244] name="push"
            arguments: Literal[245,250] value="ran" raw="\"ran\""
          alternate: Literal[254,255] value=0 raw="0"
        consequent: ExpressionStatement[257,275]
          expression: CallExpression[257,274]
            callee: MemberExpression[257,265]
              object: Identifier[257,260] name="log"
              property: Identifier[261,265] name="push"
            arguments: Literal[266,273] value="after" raw="\"after\""
  body[4]: ExpressionStatement[278,291]
    expression: CallExpression[278,290]
      callee: Identifier[278,284] name="picked"
      arguments: Literal[285,289] value=true raw="true"
  body[5]: ExpressionStatement[292,302]
    expression: CallExpression[292,301]
      callee: Identifier[292,298] name="picked"
      arguments: Literal[299,300] value=0 raw="0"
  body[6]: ExpressionStatement[303,316]
    expression: CallExpression[303,315]
      callee: Identifier[303,309] name="called"
      arguments: Literal[310,314] value=true raw="true"
  body[7]: ExpressionStatement[317,345]
    expression: CallExpression[317,344]
      callee: MemberExpression[317,328]
        object: Identifier[317,324] name="console"
        property: Identifier[325,328] name="log"
      arguments[0]: CallExpression[329,338]
        callee: Identifier[329,335] name="looped"
        arguments: Literal[336,337] value=3 raw="3"
      arguments[1]: Identifier[340,343] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function picked(flag) {
  if (flag ? 1 : 0) log.push("one");
  if (flag ? "" : "set") log.push("empty");
}
function looped(count) {
  while (count > 0 ? true : 0) count--;
  return count;
}
function called(flag) {
  if (flag ? log.push("ran") : 0) log.push("after");
}
picked(true);
picked(0);
called(true);
console.log(looped(3), log);
```

## prints {"mode":"minify"}: code

```
var log=[];function picked(flag){if(flag?1:0)log.push("one");if(flag?"":"set")log.push("empty")}function looped(count){while(count>0?true:0)count--;return count}function called(flag){if(flag?log.push("ran"):0)log.push("after")}picked(true);picked(0);called(true);console.log(looped(3),log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function picked(flag){flag&&log.push("one"),!flag&&log.push("empty")}function looped(count){for(;count>0;)count--;return count}function called(flag){flag&&log.push("ran")&&log.push("after")}picked(!0),picked(0),called(!0),console.log(looped(3),log);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function picked(o){o&&log.push("one"),!o&&log.push("empty")}function looped(o){for(;o>0;)o--;return o}function called(o){o&&log.push("ran")&&log.push("after")}picked(!0),picked(0),called(!0),console.log(looped(3),log);
```

## prints {"mode":"copy"}: code

```
var log = [];
function picked(flag) {
	if (flag ? 1 : 0) log.push("one");
	if (flag ? "" : "set") log.push("empty");
}
function looped(count) {
	while (count > 0 ? true : 0) count--;
	return count;
}
function called(flag) {
	if (flag ? log.push("ran") : 0) log.push("after");
}
picked(true);
picked(0);
called(true);
console.log(looped(3), log);

```
