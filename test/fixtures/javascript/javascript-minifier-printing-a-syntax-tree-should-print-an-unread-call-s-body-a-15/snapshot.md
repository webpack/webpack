## tokenizes: tokens

```
var[0,3] name[4,7] =[7,8] [[8,9] ][9,10] ;[10,11] function[11,19] name[20,21] ([21,22] )[22,23] {[23,24] name[24,27] .[27,28] name[28,32] ([32,33] string[33,36|34,35]="b" )[36,37] }[37,38] function[38,46] name[47,48] ([48,49] )[49,50] {[50,51] name[51,54] .[54,55] name[55,59] ([59,60] string[60,63|61,62]="c" )[63,64] }[64,65] function[65,73] name[74,75] ([75,76] name[76,77] )[77,78] {[78,79] ([79,80] function[80,88] ([88,89] )[89,90] {[90,91] if[91,93] ([93,94] name[94,95] )[95,96] {[96,97] return[97,103] }[103,104] name[104,105] ([105,106] )[106,107] }[107,108] )[108,109] ([109,110] )[110,111] }[111,112] name[112,113] ([113,114] num[114,115] )[115,116] ;[116,117] name[117,118] ([118,119] num[119,120] )[120,121] ;[121,122] name[122,123] ([123,124] null[124,128] )[128,129] ;[129,130] name[130,137] .[137,138] name[138,141] ([141,142] name[142,145] .[145,146] name[146,150] ([150,151] )[151,152] )[152,153] end=153
```

## parses: tree

```
Program[0,153] sourceType="module"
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
  body[3]: FunctionDeclaration[65,112]
    id: Identifier[74,75] name="g"
    params: Identifier[76,77] name="a"
    body: BlockStatement[78,112]
      body: ExpressionStatement[79,111]
        expression: CallExpression[79,111]
          callee: FunctionExpression[80,108]
            body: BlockStatement[90,108]
              body[0]: IfStatement[91,104]
                test: Identifier[94,95] name="a"
                consequent: BlockStatement[96,104]
                  body: ReturnStatement[97,103]
              body[1]: ExpressionStatement[104,107]
                expression: CallExpression[104,107]
                  callee: Identifier[104,105] name="b"
  body[4]: ExpressionStatement[112,117]
    expression: CallExpression[112,116]
      callee: Identifier[112,113] name="g"
      arguments: Literal[114,115] value=0 raw="0"
  body[5]: ExpressionStatement[117,122]
    expression: CallExpression[117,121]
      callee: Identifier[117,118] name="g"
      arguments: Literal[119,120] value=1 raw="1"
  body[6]: ExpressionStatement[122,130]
    expression: CallExpression[122,129]
      callee: Identifier[122,123] name="g"
      arguments: Literal[124,128] raw="null"
  body[7]: ExpressionStatement[130,153]
    expression: CallExpression[130,153]
      callee: MemberExpression[130,141]
        object: Identifier[130,137] name="console"
        property: Identifier[138,141] name="log"
      arguments: CallExpression[142,152]
        callee: MemberExpression[142,150]
          object: Identifier[142,145] name="log"
          property: Identifier[146,150] name="join"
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
      if (a) {
        return;
      }
      b();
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
var log=[];function b(){log.push("b")}function c(){log.push("c")}function g(a){(function(){if(a){return}b()})()}g(0);g(1);g(null);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function b(){log.push("b")}function c(){log.push("c")}function g(n){n||b()}g(0),g(1),g(null),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log=[];function b(){log.push('b')}function c(){log.push('c')}function g(a){(function(){if(a){return}b()})()}g(0);g(1);g(null);console.log(log.join())
```
