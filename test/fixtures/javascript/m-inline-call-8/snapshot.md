## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] ([15,16] function[16,24] name[25,26] ([26,27] )[27,28] {[29,30] if[31,33] ([34,35] name[35,36] )[36,37] name[38,39] ([39,40] )[40,41] ;[41,42] name[43,44] ([44,45] )[45,46] ;[46,47] }[48,49] )[49,50] ([50,51] )[51,52] ;[52,53] name[54,55] ([55,56] )[56,57] ;[57,58] }[59,60] function[61,69] name[70,71] ([71,72] )[72,73] {[74,75] ([76,77] function[77,85] name[86,87] ([87,88] )[88,89] {[90,91] if[92,94] ([95,96] name[96,97] )[97,98] name[99,100] ([100,101] )[101,102] ;[102,103] name[104,105] ([105,106] )[106,107] ;[107,108] }[109,110] )[110,111] ([111,112] )[112,113] ;[113,114] name[115,116] ([116,117] )[117,118] ;[118,119] }[120,121] function[122,130] name[131,132] ([132,133] )[133,134] {[135,136] var[137,140] name[141,142] =[143,144] function[145,153] name[154,155] ([155,156] )[156,157] {[158,159] if[160,162] ([163,164] name[164,165] )[165,166] name[167,168] ([168,169] )[169,170] ;[170,171] name[172,173] ([173,174] )[174,175] ;[175,176] }[177,178] ;[178,179] name[180,181] ([181,182] )[182,183] ;[183,184] name[185,186] ([186,187] )[187,188] ;[188,189] }[190,191] end=192
```

## parses: tree

```
Program[0,192] sourceType="module"
  body[0]: FunctionDeclaration[0,60]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,60]
      body[0]: ExpressionStatement[15,53]
        expression: CallExpression[15,52]
          callee: FunctionExpression[16,49]
            id: Identifier[25,26] name="f"
            body: BlockStatement[29,49]
              body[0]: IfStatement[31,42]
                test: Identifier[35,36] name="p"
                consequent: ExpressionStatement[38,42]
                  expression: CallExpression[38,41]
                    callee: Identifier[38,39] name="x"
              body[1]: ExpressionStatement[43,47]
                expression: CallExpression[43,46]
                  callee: Identifier[43,44] name="y"
      body[1]: ExpressionStatement[54,58]
        expression: CallExpression[54,57]
          callee: Identifier[54,55] name="z"
  body[1]: FunctionDeclaration[61,121]
    id: Identifier[70,71] name="b"
    body: BlockStatement[74,121]
      body[0]: ExpressionStatement[76,114]
        expression: CallExpression[76,113]
          callee: FunctionExpression[77,110]
            id: Identifier[86,87] name="f"
            body: BlockStatement[90,110]
              body[0]: IfStatement[92,103]
                test: Identifier[96,97] name="p"
                consequent: ExpressionStatement[99,103]
                  expression: CallExpression[99,102]
                    callee: Identifier[99,100] name="f"
              body[1]: ExpressionStatement[104,108]
                expression: CallExpression[104,107]
                  callee: Identifier[104,105] name="y"
      body[1]: ExpressionStatement[115,119]
        expression: CallExpression[115,118]
          callee: Identifier[115,116] name="z"
  body[2]: FunctionDeclaration[122,191]
    id: Identifier[131,132] name="c"
    body: BlockStatement[135,191]
      body[0]: VariableDeclaration[137,179] kind="var"
        declarations: VariableDeclarator[141,178]
          id: Identifier[141,142] name="h"
          init: FunctionExpression[145,178]
            id: Identifier[154,155] name="f"
            body: BlockStatement[158,178]
              body[0]: IfStatement[160,171]
                test: Identifier[164,165] name="p"
                consequent: ExpressionStatement[167,171]
                  expression: CallExpression[167,170]
                    callee: Identifier[167,168] name="x"
              body[1]: ExpressionStatement[172,176]
                expression: CallExpression[172,175]
                  callee: Identifier[172,173] name="y"
      body[1]: ExpressionStatement[180,184]
        expression: CallExpression[180,183]
          callee: Identifier[180,181] name="h"
      body[2]: ExpressionStatement[185,189]
        expression: CallExpression[185,188]
          callee: Identifier[185,186] name="z"
```

## prints {"mode":"beautify"}: code

```
function a() {
  (
    function f() {
      if (p) x();
      y();
    }
  )();
  z();
}
function b() {
  (
    function f() {
      if (p) f();
      y();
    }
  )();
  z();
}
function c() {
  var h =
    function f() {
      if (p) x();
      y();
    };
  h();
  z();
}
```

## prints {"mode":"minify"}: code

```
function a(){(function f(){if(p)x();y()})();z()}function b(){(function f(){if(p)f();y()})();z()}function c(){var h=function f(){if(p)x();y()};h();z()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function a(){p&&x(),y(),z()}function b(){(function f(){p&&f(),y()})();z()}function c(){p&&x(),y(),z()}
```

## prints {"mode":"copy"}: code

```
function a() { (function f() { if (p) x(); y(); })(); z(); }
function b() { (function f() { if (p) f(); y(); })(); z(); }
function c() { var h = function f() { if (p) x(); y(); }; h(); z(); }

```
