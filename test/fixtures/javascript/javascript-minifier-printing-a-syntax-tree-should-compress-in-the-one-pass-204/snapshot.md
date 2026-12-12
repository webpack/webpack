## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] throw[18,23] name[24,25] ;[25,26] return[26,32] name[33,34] }[34,35] function[35,43] name[44,45] ([45,46] )[46,47] {[47,48] if[48,50] ([50,51] name[51,52] )[52,53] return[53,59] name[60,61] ;[61,62] if[62,64] ([64,65] name[65,66] )[66,67] throw[67,72] name[73,74] ;[74,75] return[75,81] name[82,83] }[83,84] function[84,92] name[93,94] ([94,95] )[95,96] {[96,97] if[97,99] ([99,100] name[100,101] )[101,102] {[102,103] name[103,104] ([104,105] )[105,106] ;[106,107] throw[107,112] name[113,114] }[114,115] throw[115,120] name[121,122] }[122,123] function[123,131] name[132,133] ([133,134] )[134,135] {[135,136] if[136,138] ([138,139] name[139,140] )[140,141] return[141,147] name[148,149] ;[149,150] throw[150,155] name[156,157] }[157,158] end=158
```

## parses: tree

```
Program[0,158] sourceType="module"
  body[0]: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,35]
      body[0]: IfStatement[13,26]
        test: Identifier[16,17] name="a"
        consequent: ThrowStatement[18,26]
          argument: Identifier[24,25] name="b"
      body[1]: ReturnStatement[26,34]
        argument: Identifier[33,34] name="c"
  body[1]: FunctionDeclaration[35,84]
    id: Identifier[44,45] name="g"
    body: BlockStatement[47,84]
      body[0]: IfStatement[48,62]
        test: Identifier[51,52] name="a"
        consequent: ReturnStatement[53,62]
          argument: Identifier[60,61] name="b"
      body[1]: IfStatement[62,75]
        test: Identifier[65,66] name="c"
        consequent: ThrowStatement[67,75]
          argument: Identifier[73,74] name="d"
      body[2]: ReturnStatement[75,83]
        argument: Identifier[82,83] name="e"
  body[2]: FunctionDeclaration[84,123]
    id: Identifier[93,94] name="h"
    body: BlockStatement[96,123]
      body[0]: IfStatement[97,115]
        test: Identifier[100,101] name="a"
        consequent: BlockStatement[102,115]
          body[0]: ExpressionStatement[103,107]
            expression: CallExpression[103,106]
              callee: Identifier[103,104] name="g"
          body[1]: ThrowStatement[107,114]
            argument: Identifier[113,114] name="b"
      body[1]: ThrowStatement[115,122]
        argument: Identifier[121,122] name="c"
  body[3]: FunctionDeclaration[123,158]
    id: Identifier[132,133] name="i"
    body: BlockStatement[135,158]
      body[0]: IfStatement[136,150]
        test: Identifier[139,140] name="a"
        consequent: ReturnStatement[141,150]
          argument: Identifier[148,149] name="b"
      body[1]: ThrowStatement[150,157]
        argument: Identifier[156,157] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (a) throw b;
  return c;
}
function g() {
  if (a) return b;
  if (c) throw d;
  return e;
}
function h() {
  if (a) {
    g();
    throw b;
  }
  throw c;
}
function i() {
  if (a) return b;
  throw c;
}
```

## prints {"mode":"minify"}: code

```
function f(){if(a)throw b;return c}function g(){if(a)return b;if(c)throw d;return e}function h(){if(a){g();throw b}throw c}function i(){if(a)return b;throw c}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(a)throw b;return c}function g(){if(a)return b;if(c)throw d;return e}function h(){if(a){g();throw b}throw c}function i(){if(a)return b;throw c}
```

## prints {"mode":"copy"}: code

```
function f(){if(a)throw b;return c}function g(){if(a)return b;if(c)throw d;return e}function h(){if(a){g();throw b}throw c}function i(){if(a)return b;throw c}
```
