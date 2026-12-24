## tokenizes: tokens

```
comment[0,74|2,74|0,2]// var[75,78] name[79,82] =[83,84] [[85,86] ][86,87] ;[87,88] function[89,97] name[98,101] ([101,102] name[102,107] )[107,108] {[109,110] name[112,115] .[115,116] name[116,120] ([120,121] name[121,126] )[126,127] ;[127,128] return[130,136] name[137,142] ;[142,143] }[144,145] var[146,149] name[150,154] ,[154,155] name[156,162] ;[162,163] while[164,169] ([170,171] ([171,172] {[172,173] name[174,178] }[179,180] =[181,182] {[183,184] name[185,189] :[189,190] name[191,194] ([194,195] num[195,196] )[196,197] }[198,199] )[199,200] &&[201,203] name[204,207] ([207,208] name[208,212] )[212,213] )[213,214] {[215,216] break[218,223] ;[223,224] }[225,226] for[227,230] ([231,232] ;[232,233] ([234,235] {[235,236] name[237,241] }[242,243] =[244,245] {[246,247] name[248,252] :[252,253] name[254,257] ([257,258] num[258,259] )[259,260] }[261,262] )[262,263] &&[264,266] name[267,270] ([270,271] name[271,275] )[275,276] ;[276,277] )[278,279] {[280,281] break[283,288] ;[288,289] }[290,291] while[292,297] ([298,299] ([299,300] [[300,301] name[301,307] ][307,308] =[309,310] [[311,312] name[312,315] ([315,316] num[316,317] )[317,318] ][318,319] )[319,320] &&[321,323] name[324,327] ([327,328] name[328,334] )[334,335] )[335,336] {[337,338] break[340,345] ;[345,346] }[347,348] name[349,356] .[356,357] name[357,360] ([360,361] name[361,364] .[364,365] name[365,369] ([369,370] )[370,371] ,[371,372] name[373,377] ,[377,378] name[379,385] )[385,386] ;[386,387] end=388
```

## parses: tree

```
Program[0,388] sourceType="module"
  body[0]: VariableDeclaration[75,88] kind="var"
    declarations: VariableDeclarator[79,87]
      id: Identifier[79,82] name="log"
      init: ArrayExpression[85,87]
  body[1]: FunctionDeclaration[89,145]
    id: Identifier[98,101] name="hit"
    params: Identifier[102,107] name="value"
    body: BlockStatement[109,145]
      body[0]: ExpressionStatement[112,128]
        expression: CallExpression[112,127]
          callee: MemberExpression[112,120]
            object: Identifier[112,115] name="log"
            property: Identifier[116,120] name="push"
          arguments: Identifier[121,126] name="value"
      body[1]: ReturnStatement[130,143]
        argument: Identifier[137,142] name="value"
  body[2]: VariableDeclaration[146,163] kind="var"
    declarations[0]: VariableDeclarator[150,154]
      id: Identifier[150,154] name="held"
    declarations[1]: VariableDeclarator[156,162]
      id: Identifier[156,162] name="listed"
  body[3]: WhileStatement[164,226]
    test: LogicalExpression[171,213] operator="&&"
      left: AssignmentExpression[172,199] operator="="
        left: ObjectPattern[172,180]
          properties: Property[174,178] shorthand kind="init"
            key: Identifier[174,178] name="held"
            value: Identifier[174,178] name="held"
        right: ObjectExpression[183,199]
          properties: Property[185,197] kind="init"
            key: Identifier[185,189] name="held"
            value: CallExpression[191,197]
              callee: Identifier[191,194] name="hit"
              arguments: Literal[195,196] value=1 raw="1"
      right: CallExpression[204,213]
        callee: Identifier[204,207] name="hit"
        arguments: Identifier[208,212] name="held"
    body: BlockStatement[215,226]
      body: BreakStatement[218,224]
  body[4]: ForStatement[227,291]
    test: LogicalExpression[234,276] operator="&&"
      left: AssignmentExpression[235,262] operator="="
        left: ObjectPattern[235,243]
          properties: Property[237,241] shorthand kind="init"
            key: Identifier[237,241] name="held"
            value: Identifier[237,241] name="held"
        right: ObjectExpression[246,262]
          properties: Property[248,260] kind="init"
            key: Identifier[248,252] name="held"
            value: CallExpression[254,260]
              callee: Identifier[254,257] name="hit"
              arguments: Literal[258,259] value=2 raw="2"
      right: CallExpression[267,276]
        callee: Identifier[267,270] name="hit"
        arguments: Identifier[271,275] name="held"
    body: BlockStatement[280,291]
      body: BreakStatement[283,289]
  body[5]: WhileStatement[292,348]
    test: LogicalExpression[299,335] operator="&&"
      left: AssignmentExpression[300,319] operator="="
        left: ArrayPattern[300,308]
          elements: Identifier[301,307] name="listed"
        right: ArrayExpression[311,319]
          elements: CallExpression[312,318]
            callee: Identifier[312,315] name="hit"
            arguments: Literal[316,317] value=3 raw="3"
      right: CallExpression[324,335]
        callee: Identifier[324,327] name="hit"
        arguments: Identifier[328,334] name="listed"
    body: BlockStatement[337,348]
      body: BreakStatement[340,346]
  body[6]: ExpressionStatement[349,387]
    expression: CallExpression[349,386]
      callee: MemberExpression[349,360]
        object: Identifier[349,356] name="console"
        property: Identifier[357,360] name="log"
      arguments[0]: CallExpression[361,371]
        callee: MemberExpression[361,369]
          object: Identifier[361,364] name="log"
          property: Identifier[365,369] name="join"
      arguments[1]: Identifier[373,377] name="held"
      arguments[2]: Identifier[379,385] name="listed"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function hit(value) {
  log.push(value);
  return value;
}
var held, listed;
while (({ held } = { held: hit(1) }) && hit(held)) {
  break;
}
for (;({ held } = { held: hit(2) }) && hit(held);) {
  break;
}
while (([listed] = [hit(3)]) && hit(listed)) {
  break;
}
console.log(log.join(), held, listed);
```

## prints {"mode":"minify"}: code

```
var log=[];function hit(value){log.push(value);return value}var held,listed;while(({held}={held:hit(1)})&&hit(held)){break}for(;({held}={held:hit(2)})&&hit(held);){break}while(([listed]=[hit(3)])&&hit(listed)){break}console.log(log.join(),held,listed);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[],held,listed;function hit(e){return log.push(e),e}({held}={held:hit(1)}),hit(held);({held}={held:hit(2)}),hit(held);[listed]=[hit(3)],hit(listed),console.log(log.join(),held,listed);
```

## prints {"mode":"copy"}: code

```
// What opens the statement a loop's test prints as keeps its parentheses.
var log = [];
function hit(value) {
	log.push(value);
	return value;
}
var held, listed;
while (({ held } = { held: hit(1) }) && hit(held)) {
	break;
}
for (; ({ held } = { held: hit(2) }) && hit(held); ) {
	break;
}
while (([listed] = [hit(3)]) && hit(listed)) {
	break;
}
console.log(log.join(), held, listed);

```
