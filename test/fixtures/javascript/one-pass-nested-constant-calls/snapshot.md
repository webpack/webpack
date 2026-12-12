## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[19,25] name[26,27] ([27,28] )[28,29] +/-[30,31] name[32,33] ([33,34] num[34,35] )[35,36] +/-[37,38] name[39,40] ([40,41] name[41,42] ([42,43] )[43,44] ,[44,45] num[46,47] ,[47,48] num[49,50] )[50,51] ;[51,52] function[57,65] name[66,67] ([67,68] )[68,69] {[70,71] return[80,86] num[87,88] ;[88,89] }[94,95] function[100,108] name[109,110] ([110,111] name[111,112] )[112,113] {[114,115] return[124,130] name[131,132] ;[132,133] }[138,139] }[140,141] name[142,149] .[149,150] name[150,153] ([153,154] name[154,155] ([155,156] )[156,157] )[157,158] ;[158,159] end=160
```

## parses: tree

```
Program[0,160] sourceType="module"
  body[0]: FunctionDeclaration[0,141]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,141]
      body[0]: ReturnStatement[19,52]
        argument: BinaryExpression[26,51] operator="-"
          left: BinaryExpression[26,36] operator="+"
            left: CallExpression[26,29]
              callee: Identifier[26,27] name="g"
            right: CallExpression[32,36]
              callee: Identifier[32,33] name="h"
              arguments: Literal[34,35] value=1 raw="1"
          right: CallExpression[39,51]
            callee: Identifier[39,40] name="h"
            arguments[0]: CallExpression[41,44]
              callee: Identifier[41,42] name="g"
            arguments[1]: Literal[46,47] value=2 raw="2"
            arguments[2]: Literal[49,50] value=3 raw="3"
      body[1]: FunctionDeclaration[57,95]
        id: Identifier[66,67] name="g"
        body: BlockStatement[70,95]
          body: ReturnStatement[80,89]
            argument: Literal[87,88] value=4 raw="4"
      body[2]: FunctionDeclaration[100,139]
        id: Identifier[109,110] name="h"
        params: Identifier[111,112] name="a"
        body: BlockStatement[114,139]
          body: ReturnStatement[124,133]
            argument: Identifier[131,132] name="a"
  body[1]: ExpressionStatement[142,159]
    expression: CallExpression[142,158]
      callee: MemberExpression[142,153]
        object: Identifier[142,149] name="console"
        property: Identifier[150,153] name="log"
      arguments: CallExpression[154,157]
        callee: Identifier[154,155] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return g() + h(1) - h(g(), 2, 3);
  function g() {
    return 4;
  }
  function h(a) {
    return a;
  }
}
console.log(f());
```

## prints {"mode":"minify"}: code

```
function f(){return g()+h(1)-h(g(),2,3);function g(){return 4}function h(a){return a}}console.log(f());
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_funcs":true,"reduce_vars":true,"unused":true},"mangle":false}: code

```
function f(){return 1}console.log(f());
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_funcs":true,"reduce_vars":true,"unused":true},"mangle":true}: code

```
function f(){return 1}console.log(f());
```

## prints {"mode":"copy"}: code

```
function f() {
    return g() + h(1) - h(g(), 2, 3);
    function g() {
        return 4;
    }
    function h(a) {
        return a;
    }
}
console.log(f());

```
