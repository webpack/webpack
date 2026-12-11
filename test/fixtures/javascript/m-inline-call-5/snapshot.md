## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] name[30,31] ([31,32] )[32,33] ;[33,34] }[35,36] function[37,45] name[46,47] ([47,48] )[48,49] {[50,51] name[52,53] ([53,54] )[54,55] ;[55,56] }[57,58] function[59,67] name[68,69] ([69,70] )[70,71] {[72,73] name[74,75] ([75,76] )[76,77] ;[77,78] }[79,80] name[81,82] ([82,83] )[83,84] ;[84,85] }[86,87] function[88,96] name[97,98] ([98,99] )[99,100] {[101,102] function[103,111] name[112,113] ([113,114] )[114,115] {[116,117] name[118,119] ([119,120] )[120,121] ;[121,122] }[123,124] function[125,133] name[134,135] ([135,136] )[136,137] {[138,139] name[140,141] ([141,142] )[142,143] ;[143,144] }[145,146] name[147,148] ([148,149] )[149,150] ;[150,151] }[152,153] function[154,162] name[163,164] ([164,165] )[165,166] {[167,168] function[169,177] name[178,179] ([179,180] )[180,181] {[182,183] name[184,185] ([185,186] )[186,187] ;[187,188] }[189,190] function[191,199] name[200,201] ([201,202] )[202,203] {[204,205] name[206,207] ([207,208] )[208,209] ;[209,210] }[211,212] function[213,221] name[222,223] ([223,224] )[224,225] {[226,227] name[228,229] ([229,230] )[230,231] ;[231,232] }[233,234] name[235,236] ([236,237] )[237,238] ;[238,239] }[240,241] end=242
```

## parses: tree

```
Program[0,242] sourceType="module"
  body[0]: FunctionDeclaration[0,87]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,87]
      body[0]: FunctionDeclaration[15,36]
        id: Identifier[24,25] name="f"
        body: BlockStatement[28,36]
          body: ExpressionStatement[30,34]
            expression: CallExpression[30,33]
              callee: Identifier[30,31] name="h"
      body[1]: FunctionDeclaration[37,58]
        id: Identifier[46,47] name="g"
        body: BlockStatement[50,58]
          body: ExpressionStatement[52,56]
            expression: CallExpression[52,55]
              callee: Identifier[52,53] name="f"
      body[2]: FunctionDeclaration[59,80]
        id: Identifier[68,69] name="h"
        body: BlockStatement[72,80]
          body: ExpressionStatement[74,78]
            expression: CallExpression[74,77]
              callee: Identifier[74,75] name="g"
      body[3]: ExpressionStatement[81,85]
        expression: CallExpression[81,84]
          callee: Identifier[81,82] name="x"
  body[1]: FunctionDeclaration[88,153]
    id: Identifier[97,98] name="b"
    body: BlockStatement[101,153]
      body[0]: FunctionDeclaration[103,124]
        id: Identifier[112,113] name="f"
        body: BlockStatement[116,124]
          body: ExpressionStatement[118,122]
            expression: CallExpression[118,121]
              callee: Identifier[118,119] name="h"
      body[1]: FunctionDeclaration[125,146]
        id: Identifier[134,135] name="h"
        body: BlockStatement[138,146]
          body: ExpressionStatement[140,144]
            expression: CallExpression[140,143]
              callee: Identifier[140,141] name="f"
      body[2]: ExpressionStatement[147,151]
        expression: CallExpression[147,150]
          callee: Identifier[147,148] name="x"
  body[2]: FunctionDeclaration[154,241]
    id: Identifier[163,164] name="c"
    body: BlockStatement[167,241]
      body[0]: FunctionDeclaration[169,190]
        id: Identifier[178,179] name="f"
        body: BlockStatement[182,190]
          body: ExpressionStatement[184,188]
            expression: CallExpression[184,187]
              callee: Identifier[184,185] name="h"
      body[1]: FunctionDeclaration[191,212]
        id: Identifier[200,201] name="h"
        body: BlockStatement[204,212]
          body: ExpressionStatement[206,210]
            expression: CallExpression[206,209]
              callee: Identifier[206,207] name="k"
      body[2]: FunctionDeclaration[213,234]
        id: Identifier[222,223] name="k"
        body: BlockStatement[226,234]
          body: ExpressionStatement[228,232]
            expression: CallExpression[228,231]
              callee: Identifier[228,229] name="z"
      body[3]: ExpressionStatement[235,239]
        expression: CallExpression[235,238]
          callee: Identifier[235,236] name="f"
```

## prints {"mode":"beautify"}: code

```
function a() {
  function f() {
    h();
  }
  function g() {
    f();
  }
  function h() {
    g();
  }
  x();
}
function b() {
  function f() {
    h();
  }
  function h() {
    f();
  }
  x();
}
function c() {
  function f() {
    h();
  }
  function h() {
    k();
  }
  function k() {
    z();
  }
  f();
}
```

## prints {"mode":"minify"}: code

```
function a(){function f(){h()}function g(){f()}function h(){g()}x()}function b(){function f(){h()}function h(){f()}x()}function c(){function f(){h()}function h(){k()}function k(){z()}f()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(){x()}function b(){x()}function c(){z()}
```

## prints {"mode":"copy"}: code

```
function a() { function f() { h(); } function g() { f(); } function h() { g(); } x(); }
function b() { function f() { h(); } function h() { f(); } x(); }
function c() { function f() { h(); } function h() { k(); } function k() { z(); } f(); }

```
