## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,30] )[30,31] {[32,33] name[35,38] .[38,39] name[39,43] ([43,44] name[44,49] )[49,50] ;[50,51] return[53,59] name[60,65] ;[65,66] }[67,68] var[69,72] name[73,74] =[75,76] num[77,78] ;[78,79] comment[80,155|82,155|80,82]// name[156,157] ==/!=/===/!==[158,160] `[161,162] template[162,163] ${[163,165] name[165,166] ([166,167] num[167,168] )[168,169] }[169,170] template[170,170] `[170,171] ;[171,172] `[173,174] template[174,175] ${[175,177] name[177,178] ([178,179] num[179,180] )[180,181] }[181,182] template[182,183] `[183,184] ==/!=/===/!==[185,188] name[189,190] ;[190,191] num[192,193] </>/<=/>=[194,195] `[196,197] template[197,198] ${[198,200] name[200,201] ([201,202] num[202,203] )[203,204] }[204,205] template[205,206] ${[206,208] name[208,209] ([209,210] num[210,211] )[211,212] }[212,213] template[213,213] `[213,214] ;[214,215] comment[216,250|218,250|216,218]// ([251,252] name[252,253] ==/!=/===/!==[254,256] `[257,258] template[258,259] ${[259,261] name[261,262] ([262,263] num[263,264] )[264,265] }[265,266] template[266,266] `[266,267] ,[267,268] name[269,270] ([270,271] num[271,272] )[272,273] )[273,274] ;[274,275] comment[276,358|278,358|276,278]// delete[359,365] !/~[366,367] name[367,368] ([368,369] num[369,370] )[370,371] ;[371,372] delete[373,379] void[380,384] name[385,386] ([386,387] num[387,388] )[388,389] ;[389,390] name[391,398] .[398,399] name[399,402] ([402,403] name[403,406] .[406,407] name[407,411] ([411,412] )[412,413] )[413,414] ;[414,415] end=416
```

## parses: tree

```
Program[0,416] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,68]
    id: Identifier[23,24] name="g"
    params: Identifier[25,30] name="value"
    body: BlockStatement[32,68]
      body[0]: ExpressionStatement[35,51]
        expression: CallExpression[35,50]
          callee: MemberExpression[35,43]
            object: Identifier[35,38] name="log"
            property: Identifier[39,43] name="push"
          arguments: Identifier[44,49] name="value"
      body[1]: ReturnStatement[53,66]
        argument: Identifier[60,65] name="value"
  body[2]: VariableDeclaration[69,79] kind="var"
    declarations: VariableDeclarator[73,78]
      id: Identifier[73,74] name="a"
      init: Literal[77,78] value=1 raw="1"
  body[3]: ExpressionStatement[156,172]
    expression: BinaryExpression[156,171] operator="=="
      left: Identifier[156,157] name="a"
      right: TemplateLiteral[161,171]
        quasis[0]: TemplateElement[162,163] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[170,170] value={"raw":"","cooked":""} tail
        expressions: CallExpression[165,169]
          callee: Identifier[165,166] name="g"
          arguments: Literal[167,168] value=2 raw="2"
  body[4]: ExpressionStatement[173,191]
    expression: BinaryExpression[173,190] operator="==="
      left: TemplateLiteral[173,184]
        quasis[0]: TemplateElement[174,175] value={"raw":"y","cooked":"y"}
        quasis[1]: TemplateElement[182,183] value={"raw":"z","cooked":"z"} tail
        expressions: CallExpression[177,181]
          callee: Identifier[177,178] name="g"
          arguments: Literal[179,180] value=3 raw="3"
      right: Identifier[189,190] name="a"
  body[5]: ExpressionStatement[192,215]
    expression: BinaryExpression[192,214] operator="<"
      left: Literal[192,193] value=1 raw="1"
      right: TemplateLiteral[196,214]
        quasis[0]: TemplateElement[197,198] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[205,206] value={"raw":"y","cooked":"y"}
        quasis[2]: TemplateElement[213,213] value={"raw":"","cooked":""} tail
        expressions[0]: CallExpression[200,204]
          callee: Identifier[200,201] name="g"
          arguments: Literal[202,203] value=4 raw="4"
        expressions[1]: CallExpression[208,212]
          callee: Identifier[208,209] name="g"
          arguments: Literal[210,211] value=5 raw="5"
  body[6]: ExpressionStatement[251,275]
    expression: SequenceExpression[252,273]
      expressions[0]: BinaryExpression[252,267] operator="=="
        left: Identifier[252,253] name="a"
        right: TemplateLiteral[257,267]
          quasis[0]: TemplateElement[258,259] value={"raw":"x","cooked":"x"}
          quasis[1]: TemplateElement[266,266] value={"raw":"","cooked":""} tail
          expressions: CallExpression[261,265]
            callee: Identifier[261,262] name="g"
            arguments: Literal[263,264] value=6 raw="6"
      expressions[1]: CallExpression[269,273]
        callee: Identifier[269,270] name="g"
        arguments: Literal[271,272] value=7 raw="7"
  body[7]: ExpressionStatement[359,372]
    expression: UnaryExpression[359,371] prefix operator="delete"
      argument: UnaryExpression[366,371] prefix operator="!"
        argument: CallExpression[367,371]
          callee: Identifier[367,368] name="g"
          arguments: Literal[369,370] value=8 raw="8"
  body[8]: ExpressionStatement[373,390]
    expression: UnaryExpression[373,389] prefix operator="delete"
      argument: UnaryExpression[380,389] prefix operator="void"
        argument: CallExpression[385,389]
          callee: Identifier[385,386] name="g"
          arguments: Literal[387,388] value=9 raw="9"
  body[9]: ExpressionStatement[391,415]
    expression: CallExpression[391,414]
      callee: MemberExpression[391,402]
        object: Identifier[391,398] name="console"
        property: Identifier[399,402] name="log"
      arguments: CallExpression[403,413]
        callee: MemberExpression[403,411]
          object: Identifier[403,406] name="log"
          property: Identifier[407,411] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function g(value) {
  log.push(value);
  return value;
}
var a = 1;
a == `x${g(2)}`;
`y${g(3)}z` === a;
1 < `x${g(4)}y${g(5)}`;
a == `x${g(6)}`, g(7);
delete !g(8);
delete void g(9);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function g(value){log.push(value);return value}var a=1;a==`x${g(2)}`;`y${g(3)}z`===a;1<`x${g(4)}y${g(5)}`;a==`x${g(6)}`,g(7);delete!g(8);delete void g(9);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function g(value){return log.push(value),value}var a=1;a==`x${g(2)}`,`${g(3)}`,`${g(4)}${g(5)}`,a==`x${g(6)}`,g(7),g(8),g(9),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function g(value) {
	log.push(value);
	return value;
}
var a = 1;
// A comparison nobody reads runs its sides, a template only what it holds.
a == `x${g(2)}`;
`y${g(3)}z` === a;
1 < `x${g(4)}y${g(5)}`;
// So does one leading a sequence.
(a == `x${g(6)}`, g(7));
// A `delete` of no reference nobody reads runs what it takes, which nobody reads.
delete !g(8);
delete void g(9);
console.log(log.join());

```
