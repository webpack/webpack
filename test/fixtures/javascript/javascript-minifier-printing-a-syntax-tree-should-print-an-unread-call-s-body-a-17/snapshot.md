## tokenizes: tokens

```
var[0,3] name[4,7] =[7,8] [[8,9] ][9,10] ;[10,11] function[11,19] name[20,21] ([21,22] )[22,23] {[23,24] name[24,27] .[27,28] name[28,32] ([32,33] string[33,36|34,35]="b" )[36,37] }[37,38] function[38,46] name[47,48] ([48,49] )[49,50] {[50,51] name[51,54] .[54,55] name[55,59] ([59,60] string[60,63|61,62]="c" )[63,64] }[64,65] function[65,73] name[74,75] ([75,76] name[76,77] )[77,78] {[78,79] ([79,80] function[80,88] ([88,89] )[89,90] {[90,91] if[91,93] ([93,94] name[94,95] ??[95,97] num[97,98] )[98,99] return[99,105] ;[105,106] name[106,107] ([107,108] )[108,109] }[109,110] )[110,111] ([111,112] )[112,113] }[113,114] name[114,115] ([115,116] num[116,117] )[117,118] ;[118,119] name[119,120] ([120,121] num[121,122] )[122,123] ;[123,124] name[124,125] ([125,126] null[126,130] )[130,131] ;[131,132] name[132,139] .[139,140] name[140,143] ([143,144] name[144,147] .[147,148] name[148,152] ([152,153] )[153,154] )[154,155] end=155
```

## parses: tree

```
Program[0,155] sourceType="module"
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
  body[3]: FunctionDeclaration[65,114]
    id: Identifier[74,75] name="g"
    params: Identifier[76,77] name="a"
    body: BlockStatement[78,114]
      body: ExpressionStatement[79,113]
        expression: CallExpression[79,113]
          callee: FunctionExpression[80,110]
            body: BlockStatement[90,110]
              body[0]: IfStatement[91,106]
                test: LogicalExpression[94,98] operator="??"
                  left: Identifier[94,95] name="a"
                  right: Literal[97,98] value=0 raw="0"
                consequent: ReturnStatement[99,106]
              body[1]: ExpressionStatement[106,109]
                expression: CallExpression[106,109]
                  callee: Identifier[106,107] name="b"
  body[4]: ExpressionStatement[114,119]
    expression: CallExpression[114,118]
      callee: Identifier[114,115] name="g"
      arguments: Literal[116,117] value=0 raw="0"
  body[5]: ExpressionStatement[119,124]
    expression: CallExpression[119,123]
      callee: Identifier[119,120] name="g"
      arguments: Literal[121,122] value=1 raw="1"
  body[6]: ExpressionStatement[124,132]
    expression: CallExpression[124,131]
      callee: Identifier[124,125] name="g"
      arguments: Literal[126,130] raw="null"
  body[7]: ExpressionStatement[132,155]
    expression: CallExpression[132,155]
      callee: MemberExpression[132,143]
        object: Identifier[132,139] name="console"
        property: Identifier[140,143] name="log"
      arguments: CallExpression[144,154]
        callee: MemberExpression[144,152]
          object: Identifier[144,147] name="log"
          property: Identifier[148,152] name="join"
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
      if (a ?? 0) return;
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
var log=[];function b(){log.push("b")}function c(){log.push("c")}function g(a){(function(){if(a??0)return;b()})()}g(0);g(1);g(null);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function b(){log.push("b")}function c(){log.push("c")}function g(n){n||b()}g(0),g(1),g(null),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log=[];function b(){log.push('b')}function c(){log.push('c')}function g(a){(function(){if(a??0)return;b()})()}g(0);g(1);g(null);console.log(log.join())
```
