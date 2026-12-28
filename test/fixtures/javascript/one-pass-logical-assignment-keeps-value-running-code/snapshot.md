## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] name[30,34] )[34,35] {[36,37] name[39,42] .[42,43] name[43,47] ([47,48] name[48,52] )[52,53] ;[53,54] return[56,62] num[63,64] ;[64,65] }[66,67] function[68,76] name[77,79] ([79,80] name[80,81] )[81,82] {[83,84] var[86,89] name[90,91] =[92,93] name[94,100] ([100,101] string[101,105|102,104]="or" )[105,106] ;[106,107] name[109,110] _=[111,114] name[115,116] ;[116,117] return[119,125] name[126,127] ;[127,128] }[129,130] function[131,139] name[140,143] ([143,144] name[144,145] )[145,146] {[147,148] var[150,153] name[154,155] =[156,157] name[158,164] ([164,165] string[165,170|166,169]="and" )[170,171] ;[171,172] name[174,175] _=[176,179] name[180,181] ;[181,182] return[184,190] name[191,192] ;[192,193] }[194,195] function[196,204] name[205,212] ([212,213] name[213,214] )[214,215] {[216,217] var[219,222] name[223,224] =[225,226] name[227,233] ([233,234] string[234,243|235,242]="nullish" )[243,244] ;[244,245] name[247,248] _=[249,252] name[253,254] ;[254,255] return[257,263] name[264,265] ;[265,266] }[267,268] function[269,277] name[278,282] ([282,283] name[283,284] )[284,285] {[286,287] var[289,292] name[293,294] =[295,296] num[297,298] ;[298,299] name[301,302] _=[303,306] name[307,308] ;[308,309] return[311,317] name[318,319] ;[319,320] }[321,322] name[323,330] .[330,331] name[331,334] ([334,335] name[335,337] ([337,338] num[338,339] )[339,340] ,[340,341] name[342,344] ([344,345] num[345,346] )[346,347] ,[347,348] name[349,352] ([352,353] num[353,354] )[354,355] ,[355,356] name[357,360] ([360,361] num[361,362] )[362,363] ,[363,364] name[365,372] ([372,373] num[373,374] )[374,375] ,[375,376] name[377,384] ([384,385] null[385,389] )[389,390] )[390,391] ;[391,392] name[393,400] .[400,401] name[401,404] ([404,405] name[405,409] ([409,410] num[410,411] )[411,412] ,[412,413] name[414,418] ([418,419] num[419,420] )[420,421] ,[421,422] name[423,426] .[426,427] name[427,431] ([431,432] string[432,435|433,434]="," )[435,436] )[436,437] ;[437,438] end=439
```

## parses: tree

```
Program[0,439] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,67]
    id: Identifier[23,29] name="effect"
    params: Identifier[30,34] name="name"
    body: BlockStatement[36,67]
      body[0]: ExpressionStatement[39,54]
        expression: CallExpression[39,53]
          callee: MemberExpression[39,47]
            object: Identifier[39,42] name="log"
            property: Identifier[43,47] name="push"
          arguments: Identifier[48,52] name="name"
      body[1]: ReturnStatement[56,65]
        argument: Literal[63,64] value=2 raw="2"
  body[2]: FunctionDeclaration[68,130]
    id: Identifier[77,79] name="or"
    params: Identifier[80,81] name="a"
    body: BlockStatement[83,130]
      body[0]: VariableDeclaration[86,107] kind="var"
        declarations: VariableDeclarator[90,106]
          id: Identifier[90,91] name="b"
          init: CallExpression[94,106]
            callee: Identifier[94,100] name="effect"
            arguments: Literal[101,105] value="or" raw="\"or\""
      body[1]: ExpressionStatement[109,117]
        expression: AssignmentExpression[109,116] operator="||="
          left: Identifier[109,110] name="a"
          right: Identifier[115,116] name="b"
      body[2]: ReturnStatement[119,128]
        argument: Identifier[126,127] name="a"
  body[3]: FunctionDeclaration[131,195]
    id: Identifier[140,143] name="and"
    params: Identifier[144,145] name="a"
    body: BlockStatement[147,195]
      body[0]: VariableDeclaration[150,172] kind="var"
        declarations: VariableDeclarator[154,171]
          id: Identifier[154,155] name="b"
          init: CallExpression[158,171]
            callee: Identifier[158,164] name="effect"
            arguments: Literal[165,170] value="and" raw="\"and\""
      body[1]: ExpressionStatement[174,182]
        expression: AssignmentExpression[174,181] operator="&&="
          left: Identifier[174,175] name="a"
          right: Identifier[180,181] name="b"
      body[2]: ReturnStatement[184,193]
        argument: Identifier[191,192] name="a"
  body[4]: FunctionDeclaration[196,268]
    id: Identifier[205,212] name="nullish"
    params: Identifier[213,214] name="a"
    body: BlockStatement[216,268]
      body[0]: VariableDeclaration[219,245] kind="var"
        declarations: VariableDeclarator[223,244]
          id: Identifier[223,224] name="b"
          init: CallExpression[227,244]
            callee: Identifier[227,233] name="effect"
            arguments: Literal[234,243] value="nullish" raw="\"nullish\""
      body[1]: ExpressionStatement[247,255]
        expression: AssignmentExpression[247,254] operator="??="
          left: Identifier[247,248] name="a"
          right: Identifier[253,254] name="b"
      body[2]: ReturnStatement[257,266]
        argument: Identifier[264,265] name="a"
  body[5]: FunctionDeclaration[269,322]
    id: Identifier[278,282] name="pure"
    params: Identifier[283,284] name="a"
    body: BlockStatement[286,322]
      body[0]: VariableDeclaration[289,299] kind="var"
        declarations: VariableDeclarator[293,298]
          id: Identifier[293,294] name="b"
          init: Literal[297,298] value=3 raw="3"
      body[1]: ExpressionStatement[301,309]
        expression: AssignmentExpression[301,308] operator="||="
          left: Identifier[301,302] name="a"
          right: Identifier[307,308] name="b"
      body[2]: ReturnStatement[311,320]
        argument: Identifier[318,319] name="a"
  body[6]: ExpressionStatement[323,392]
    expression: CallExpression[323,391]
      callee: MemberExpression[323,334]
        object: Identifier[323,330] name="console"
        property: Identifier[331,334] name="log"
      arguments[0]: CallExpression[335,340]
        callee: Identifier[335,337] name="or"
        arguments: Literal[338,339] value=1 raw="1"
      arguments[1]: CallExpression[342,347]
        callee: Identifier[342,344] name="or"
        arguments: Literal[345,346] value=0 raw="0"
      arguments[2]: CallExpression[349,355]
        callee: Identifier[349,352] name="and"
        arguments: Literal[353,354] value=1 raw="1"
      arguments[3]: CallExpression[357,363]
        callee: Identifier[357,360] name="and"
        arguments: Literal[361,362] value=0 raw="0"
      arguments[4]: CallExpression[365,375]
        callee: Identifier[365,372] name="nullish"
        arguments: Literal[373,374] value=1 raw="1"
      arguments[5]: CallExpression[377,390]
        callee: Identifier[377,384] name="nullish"
        arguments: Literal[385,389] raw="null"
  body[7]: ExpressionStatement[393,438]
    expression: CallExpression[393,437]
      callee: MemberExpression[393,404]
        object: Identifier[393,400] name="console"
        property: Identifier[401,404] name="log"
      arguments[0]: CallExpression[405,412]
        callee: Identifier[405,409] name="pure"
        arguments: Literal[410,411] value=0 raw="0"
      arguments[1]: CallExpression[414,421]
        callee: Identifier[414,418] name="pure"
        arguments: Literal[419,420] value=1 raw="1"
      arguments[2]: CallExpression[423,436]
        callee: MemberExpression[423,431]
          object: Identifier[423,426] name="log"
          property: Identifier[427,431] name="join"
        arguments: Literal[432,435] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
function effect(name) {
  log.push(name);
  return 2;
}
function or(a) {
  var b = effect("or");
  a ||= b;
  return a;
}
function and(a) {
  var b = effect("and");
  a &&= b;
  return a;
}
function nullish(a) {
  var b = effect("nullish");
  a ??= b;
  return a;
}
function pure(a) {
  var b = 3;
  a ||= b;
  return a;
}
console.log(or(1), or(0), and(1), and(0), nullish(1), nullish(null));
console.log(pure(0), pure(1), log.join(","));
```

## prints {"mode":"minify"}: code

```
var log=[];function effect(name){log.push(name);return 2}function or(a){var b=effect("or");a||=b;return a}function and(a){var b=effect("and");a&&=b;return a}function nullish(a){var b=effect("nullish");a??=b;return a}function pure(a){var b=3;a||=b;return a}console.log(or(1),or(0),and(1),and(0),nullish(1),nullish(null));console.log(pure(0),pure(1),log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function effect(name){return log.push(name),2}function or(a){var b=effect("or");return a||b}function and(a){var b=effect("and");return a&&b}function nullish(a){var b=effect("nullish");return a??b}function pure(a){return a||3}console.log(or(1),or(0),and(1),and(0),nullish(1),nullish(null)),console.log(pure(0),pure(1),log.join(","));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var n=[];function a(a){return n.push(a),2}function r(n){var r=a("or");return n||r}function e(n){var r=a("and");return n&&r}function o(n){var r=a("nullish");return n??r}function u(n){return n||3}console.log(r(1),r(0),e(1),e(0),o(1),o(null)),console.log(u(0),u(1),n.join(","));
```

## prints {"mode":"copy"}: code

```
var log = [];
function effect(name) {
	log.push(name);
	return 2;
}
function or(a) {
	var b = effect("or");
	a ||= b;
	return a;
}
function and(a) {
	var b = effect("and");
	a &&= b;
	return a;
}
function nullish(a) {
	var b = effect("nullish");
	a ??= b;
	return a;
}
function pure(a) {
	var b = 3;
	a ||= b;
	return a;
}
console.log(or(1), or(0), and(1), and(0), nullish(1), nullish(null));
console.log(pure(0), pure(1), log.join(","));

```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"namedCurrentReturnData"}}: code

```
var n=[];function a(a){return n.push(a),2}function r(n){var r=a("or");return n||r}function e(n){var r=a("and");return n&&r}function o(n){var r=a("nullish");return n??r}console.log(r(1),r(0),e(1),e(0),o(1),o(null)),console.log(3,1,n.join(","));
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"namedCurrentReturnData"}}: check

```
{"profiles":47,"actualScript":9,"actualModule":38,"recovered":true,"engineIdentifierChecks":11}
```
