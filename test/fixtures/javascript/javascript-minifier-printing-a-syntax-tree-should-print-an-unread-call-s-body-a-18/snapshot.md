## tokenizes: tokens

```
var[0,3] name[4,7] =[7,8] [[8,9] ][9,10] ;[10,11] function[11,19] name[20,21] ([21,22] )[22,23] {[23,24] name[24,27] .[27,28] name[28,32] ([32,33] string[33,36|34,35]="b" )[36,37] }[37,38] function[38,46] name[47,48] ([48,49] )[49,50] {[50,51] name[51,54] .[54,55] name[55,59] ([59,60] string[60,63|61,62]="c" )[63,64] }[64,65] function[65,73] name[74,75] ([75,76] name[76,77] )[77,78] {[78,79] ([79,80] function[80,88] ([88,89] )[89,90] {[90,91] if[91,93] ([93,94] name[94,95] )[95,96] return[96,102] ;[102,103] num[103,104] ,[104,105] name[105,106] ([106,107] )[107,108] }[108,109] )[109,110] ([110,111] )[111,112] }[112,113] name[113,114] ([114,115] num[115,116] )[116,117] ;[117,118] name[118,119] ([119,120] num[120,121] )[121,122] ;[122,123] name[123,124] ([124,125] null[125,129] )[129,130] ;[130,131] name[131,138] .[138,139] name[139,142] ([142,143] name[143,146] .[146,147] name[147,151] ([151,152] )[152,153] )[153,154] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[8,10]
  body[1]: FunctionDeclaration[11,38]
    id: Identifier[20,21] name="b"
    body: BlockStatement[23,38]
      body: ExpressionStatement[24,37]
        expression: CallExpression[24,37]
          callee: MemberExpression[24,32]
            object: Identifier[24,27] name="log"
            property: Identifier[28,32] name="push"
          arguments: Literal[33,36] value="b" raw="'b'"
  body[2]: FunctionDeclaration[38,65]
    id: Identifier[47,48] name="c"
    body: BlockStatement[50,65]
      body: ExpressionStatement[51,64]
        expression: CallExpression[51,64]
          callee: MemberExpression[51,59]
            object: Identifier[51,54] name="log"
            property: Identifier[55,59] name="push"
          arguments: Literal[60,63] value="c" raw="'c'"
  body[3]: FunctionDeclaration[65,113]
    id: Identifier[74,75] name="g"
    params: Identifier[76,77] name="a"
    body: BlockStatement[78,113]
      body: ExpressionStatement[79,112]
        expression: CallExpression[79,112]
          callee: FunctionExpression[80,109]
            body: BlockStatement[90,109]
              body[0]: IfStatement[91,103]
                test: Identifier[94,95] name="a"
                consequent: ReturnStatement[96,103]
              body[1]: ExpressionStatement[103,108]
                expression: SequenceExpression[103,108]
                  expressions[0]: Literal[103,104] value=0 raw="0"
                  expressions[1]: CallExpression[105,108]
                    callee: Identifier[105,106] name="b"
  body[4]: ExpressionStatement[113,118]
    expression: CallExpression[113,117]
      callee: Identifier[113,114] name="g"
      arguments: Literal[115,116] value=0 raw="0"
  body[5]: ExpressionStatement[118,123]
    expression: CallExpression[118,122]
      callee: Identifier[118,119] name="g"
      arguments: Literal[120,121] value=1 raw="1"
  body[6]: ExpressionStatement[123,131]
    expression: CallExpression[123,130]
      callee: Identifier[123,124] name="g"
      arguments: Literal[125,129] raw="null"
  body[7]: ExpressionStatement[131,154]
    expression: CallExpression[131,154]
      callee: MemberExpression[131,142]
        object: Identifier[131,138] name="console"
        property: Identifier[139,142] name="log"
      arguments: CallExpression[143,153]
        callee: MemberExpression[143,151]
          object: Identifier[143,146] name="log"
          property: Identifier[147,151] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function b() {
  log.push("b");
}
function c() {
  log.push("c");
}
function g(a) {
  (
    function () {
      if (a) return;
      0, b();
    }
  )();
}
g(0);
g(1);
g(null);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function b(){log.push("b")}function c(){log.push("c")}function g(a){(function(){if(a)return;0,b()})()}g(0);g(1);g(null);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function b(){log.push("b")}function c(){log.push("c")}function g(n){n||b()}g(0),g(1),g(null),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log=[];function b(){log.push('b')}function c(){log.push('c')}function g(a){(function(){if(a)return;0,b()})()}g(0);g(1);g(null);console.log(log.join())
```
