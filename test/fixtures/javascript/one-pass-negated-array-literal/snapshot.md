## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] )[27,28] {[29,30] name[32,35] .[35,36] name[36,40] ([40,41] string[41,46|42,45]="foo" )[46,47] ;[47,48] return[50,56] num[57,58] ;[58,59] }[60,61] name[62,69] .[69,70] name[70,73] ([73,74] !/~[74,75] [[75,76] num[76,77] ,[77,78] name[79,82] ([82,83] )[83,84] ][84,85] ,[85,86] !/~[87,88] [[88,89] num[89,90] ,[90,91] name[92,95] ([95,96] )[96,97] ,[97,98] num[99,100] ][100,101] )[101,102] ;[102,103] var[104,107] name[108,112] =[113,114] !/~[115,116] [[116,117] num[117,118] ,[118,119] name[120,123] ([123,124] )[124,125] ][125,126] ;[126,127] name[128,135] .[135,136] name[136,139] ([139,140] name[140,144] ,[144,145] !/~[146,147] [[147,148] name[148,151] ([151,152] )[152,153] ][153,154] )[154,155] ;[155,156] name[157,164] .[164,165] name[165,168] ([168,169] !/~[169,170] [[170,171] num[171,172] ,[172,173] ,[174,175] name[176,179] ([179,180] )[180,181] ][181,182] ,[182,183] !/~[184,185] [[185,186] ...[186,189] name[189,192] ,[192,193] name[194,197] ([197,198] )[198,199] ][199,200] )[200,201] ;[201,202] !/~[203,204] [[204,205] num[205,206] ,[206,207] name[208,211] ([211,212] )[212,213] ][213,214] ;[214,215] if[216,218] ([219,220] !/~[220,221] [[221,222] num[222,223] ,[223,224] name[225,228] ([228,229] )[229,230] ][230,231] )[231,232] name[233,240] .[240,241] name[241,244] ([244,245] string[245,252|246,251]="never" )[252,253] ;[253,254] name[255,262] .[262,263] name[263,266] ([266,267] name[267,270] .[270,271] name[271,275] ([275,276] )[276,277] )[277,278] ;[278,279] end=280
```

## parses: tree

```
Program[0,280] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,61]
    id: Identifier[23,26] name="foo"
    body: BlockStatement[29,61]
      body[0]: ExpressionStatement[32,48]
        expression: CallExpression[32,47]
          callee: MemberExpression[32,40]
            object: Identifier[32,35] name="log"
            property: Identifier[36,40] name="push"
          arguments: Literal[41,46] value="foo" raw="\"foo\""
      body[1]: ReturnStatement[50,59]
        argument: Literal[57,58] value=0 raw="0"
  body[2]: ExpressionStatement[62,103]
    expression: CallExpression[62,102]
      callee: MemberExpression[62,73]
        object: Identifier[62,69] name="console"
        property: Identifier[70,73] name="log"
      arguments[0]: UnaryExpression[74,85] prefix operator="!"
        argument: ArrayExpression[75,85]
          elements[0]: Literal[76,77] value=1 raw="1"
          elements[1]: CallExpression[79,84]
            callee: Identifier[79,82] name="foo"
      arguments[1]: UnaryExpression[87,101] prefix operator="!"
        argument: ArrayExpression[88,101]
          elements[0]: Literal[89,90] value=1 raw="1"
          elements[1]: CallExpression[92,97]
            callee: Identifier[92,95] name="foo"
          elements[2]: Literal[99,100] value=2 raw="2"
  body[3]: VariableDeclaration[104,127] kind="var"
    declarations: VariableDeclarator[108,126]
      id: Identifier[108,112] name="read"
      init: UnaryExpression[115,126] prefix operator="!"
        argument: ArrayExpression[116,126]
          elements[0]: Literal[117,118] value=2 raw="2"
          elements[1]: CallExpression[120,125]
            callee: Identifier[120,123] name="foo"
  body[4]: ExpressionStatement[128,156]
    expression: CallExpression[128,155]
      callee: MemberExpression[128,139]
        object: Identifier[128,135] name="console"
        property: Identifier[136,139] name="log"
      arguments[0]: Identifier[140,144] name="read"
      arguments[1]: UnaryExpression[146,154] prefix operator="!"
        argument: ArrayExpression[147,154]
          elements: CallExpression[148,153]
            callee: Identifier[148,151] name="foo"
  body[5]: ExpressionStatement[157,202]
    expression: CallExpression[157,201]
      callee: MemberExpression[157,168]
        object: Identifier[157,164] name="console"
        property: Identifier[165,168] name="log"
      arguments[0]: UnaryExpression[169,182] prefix operator="!"
        argument: ArrayExpression[170,182]
          elements[0]: Literal[171,172] value=1 raw="1"
          elements[1]: null
          elements[2]: CallExpression[176,181]
            callee: Identifier[176,179] name="foo"
      arguments[1]: UnaryExpression[184,200] prefix operator="!"
        argument: ArrayExpression[185,200]
          elements[0]: SpreadElement[186,192]
            argument: Identifier[189,192] name="log"
          elements[1]: CallExpression[194,199]
            callee: Identifier[194,197] name="foo"
  body[6]: ExpressionStatement[203,215]
    expression: UnaryExpression[203,214] prefix operator="!"
      argument: ArrayExpression[204,214]
        elements[0]: Literal[205,206] value=1 raw="1"
        elements[1]: CallExpression[208,213]
          callee: Identifier[208,211] name="foo"
  body[7]: IfStatement[216,254]
    test: UnaryExpression[220,231] prefix operator="!"
      argument: ArrayExpression[221,231]
        elements[0]: Literal[222,223] value=1 raw="1"
        elements[1]: CallExpression[225,230]
          callee: Identifier[225,228] name="foo"
    consequent: ExpressionStatement[233,254]
      expression: CallExpression[233,253]
        callee: MemberExpression[233,244]
          object: Identifier[233,240] name="console"
          property: Identifier[241,244] name="log"
        arguments: Literal[245,252] value="never" raw="\"never\""
  body[8]: ExpressionStatement[255,279]
    expression: CallExpression[255,278]
      callee: MemberExpression[255,266]
        object: Identifier[255,262] name="console"
        property: Identifier[263,266] name="log"
      arguments: CallExpression[267,277]
        callee: MemberExpression[267,275]
          object: Identifier[267,270] name="log"
          property: Identifier[271,275] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function foo() {
  log.push("foo");
  return 0;
}
console.log(![1, foo()], ![1, foo(), 2]);
var read = ![2, foo()];
console.log(read, ![foo()]);
console.log(![1, , foo()], ![...log, foo()]);
![1, foo()];
if (![1, foo()]) console.log("never");
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function foo(){log.push("foo");return 0}console.log(![1,foo()],![1,foo(),2]);var read=![2,foo()];console.log(read,![foo()]);console.log(![1,,foo()],![...log,foo()]);![1,foo()];if(![1,foo()])console.log("never");console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function foo(){return log.push("foo"),0}console.log((foo(),!1),(foo(),!1));var read=(foo(),!1);console.log(read,![foo()]),console.log((foo(),!1),![...log,foo()]),foo(),[1,foo()],console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function foo(){return log.push("foo"),0}console.log((foo(),!1),(foo(),!1));var read=(foo(),!1);console.log(read,![foo()]),console.log((foo(),!1),![...log,foo()]),foo(),[1,foo()],console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function foo() {
	log.push("foo");
	return 0;
}
console.log(![1, foo()], ![1, foo(), 2]);
var read = ![2, foo()];
console.log(read, ![foo()]);
console.log(![1, , foo()], ![...log, foo()]);
![1, foo()];
if (![1, foo()]) console.log("never");
console.log(log.join());

```
