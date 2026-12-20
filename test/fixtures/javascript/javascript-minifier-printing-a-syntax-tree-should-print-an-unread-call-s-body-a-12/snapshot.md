## tokenizes: tokens

```
var[0,3] name[4,7] =[7,8] [[8,9] ][9,10] ;[10,11] function[11,19] name[20,21] ([21,22] )[22,23] {[23,24] name[24,27] .[27,28] name[28,32] ([32,33] string[33,36|34,35]="b" )[36,37] }[37,38] function[38,46] name[47,48] ([48,49] )[49,50] {[50,51] name[51,54] .[54,55] name[55,59] ([59,60] string[60,63|61,62]="c" )[63,64] }[64,65] function[65,73] name[74,75] ([75,76] name[76,77] )[77,78] {[78,79] ([79,80] function[80,88] ([88,89] )[89,90] {[90,91] if[91,93] ([93,94] name[94,95] )[95,96] return[96,102] ;[102,103] name[103,104] ([104,105] )[105,106] ;[106,107] name[107,108] ([108,109] )[109,110] }[110,111] )[111,112] ([112,113] )[113,114] }[114,115] name[115,116] ([116,117] num[117,118] )[118,119] ;[119,120] name[120,121] ([121,122] num[122,123] )[123,124] ;[124,125] name[125,126] ([126,127] null[127,131] )[131,132] ;[132,133] name[133,140] .[140,141] name[141,144] ([144,145] name[145,148] .[148,149] name[149,153] ([153,154] )[154,155] )[155,156] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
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
  body[3]: FunctionDeclaration[65,115]
    id: Identifier[74,75] name="g"
    params: Identifier[76,77] name="a"
    body: BlockStatement[78,115]
      body: ExpressionStatement[79,114]
        expression: CallExpression[79,114]
          callee: FunctionExpression[80,111]
            body: BlockStatement[90,111]
              body[0]: IfStatement[91,103]
                test: Identifier[94,95] name="a"
                consequent: ReturnStatement[96,103]
              body[1]: ExpressionStatement[103,107]
                expression: CallExpression[103,106]
                  callee: Identifier[103,104] name="b"
              body[2]: ExpressionStatement[107,110]
                expression: CallExpression[107,110]
                  callee: Identifier[107,108] name="c"
  body[4]: ExpressionStatement[115,120]
    expression: CallExpression[115,119]
      callee: Identifier[115,116] name="g"
      arguments: Literal[117,118] value=0 raw="0"
  body[5]: ExpressionStatement[120,125]
    expression: CallExpression[120,124]
      callee: Identifier[120,121] name="g"
      arguments: Literal[122,123] value=1 raw="1"
  body[6]: ExpressionStatement[125,133]
    expression: CallExpression[125,132]
      callee: Identifier[125,126] name="g"
      arguments: Literal[127,131] raw="null"
  body[7]: ExpressionStatement[133,156]
    expression: CallExpression[133,156]
      callee: MemberExpression[133,144]
        object: Identifier[133,140] name="console"
        property: Identifier[141,144] name="log"
      arguments: CallExpression[145,155]
        callee: MemberExpression[145,153]
          object: Identifier[145,148] name="log"
          property: Identifier[149,153] name="join"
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
      b();
      c();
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
var log=[];function b(){log.push("b")}function c(){log.push("c")}function g(a){(function(){if(a)return;b();c()})()}g(0);g(1);g(null);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function b(){log.push("b")}function c(){log.push("c")}function g(n){n||(b(),c())}g(0),g(1),g(null),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log=[];function b(){log.push('b')}function c(){log.push('c')}function g(a){(function(){if(a)return;b();c()})()}g(0);g(1);g(null);console.log(log.join())
```
