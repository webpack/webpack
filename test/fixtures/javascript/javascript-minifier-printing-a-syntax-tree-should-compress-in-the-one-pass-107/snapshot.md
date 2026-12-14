## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[16,17] if[18,20] ([21,22] name[22,23] )[23,24] return[25,31] name[32,33] ,[33,34] num[35,36] ;[36,37] return[38,44] num[45,46] }[47,48] function[49,57] name[58,59] ([59,60] name[60,61] )[61,62] {[62,63] if[64,66] ([67,68] name[68,69] )[69,70] {[71,72] return[73,79] num[80,81] }[82,83] return[84,90] void[91,95] num[96,97] }[98,99] function[100,108] name[109,110] ([110,111] name[111,112] )[112,113] {[113,114] if[115,117] ([118,119] name[119,120] )[120,121] return[122,128] ;[128,129] return[130,136] num[137,138] }[139,140] end=140
```

## parses: tree

```
Program[0,140] sourceType="module"
  body[0]: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[16,48]
      body[0]: IfStatement[18,37]
        test: Identifier[22,23] name="a"
        consequent: ReturnStatement[25,37]
          argument: SequenceExpression[32,36]
            expressions[0]: Identifier[32,33] name="b"
            expressions[1]: Literal[35,36] value=1 raw="1"
      body[1]: ReturnStatement[38,46]
        argument: Literal[45,46] value=2 raw="2"
  body[1]: FunctionDeclaration[49,99]
    id: Identifier[58,59] name="g"
    params: Identifier[60,61] name="a"
    body: BlockStatement[62,99]
      body[0]: IfStatement[64,83]
        test: Identifier[68,69] name="a"
        consequent: BlockStatement[71,83]
          body: ReturnStatement[73,81]
            argument: Literal[80,81] value=1 raw="1"
      body[1]: ReturnStatement[84,97]
        argument: UnaryExpression[91,97] prefix operator="void"
          argument: Literal[96,97] value=0 raw="0"
  body[2]: FunctionDeclaration[100,140]
    id: Identifier[109,110] name="h"
    params: Identifier[111,112] name="a"
    body: BlockStatement[113,140]
      body[0]: IfStatement[115,129]
        test: Identifier[119,120] name="a"
        consequent: ReturnStatement[122,129]
      body[1]: ReturnStatement[130,138]
        argument: Literal[137,138] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) return b, 1;
  return 2;
}
function g(a) {
  if (a) {
    return 1;
  }
  return void 0;
}
function h(a) {
  if (a) return;
  return 1;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a)return b,1;return 2}function g(a){if(a){return 1}return void 0}function h(a){if(a)return;return 1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n,r){return n?1:2}function g(n){return n?1:void 0}function h(n){if(!n)return 1}
```

## prints {"mode":"copy"}: code

```
function f(a, b){ if (a) return b, 1; return 2 } function g(a){ if (a) { return 1 } return void 0 } function h(a){ if (a) return; return 1 }
```
