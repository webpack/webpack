## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] try[15,18] {[19,20] }[20,21] catch[22,27] ([28,29] name[29,30] )[30,31] {[32,33] var[34,37] name[38,39] ;[39,40] name[41,42] ([42,43] name[43,44] )[44,45] }[46,47] finally[48,55] {[56,57] name[58,59] ([59,60] )[60,61] }[62,63] return[64,70] name[71,72] }[73,74] function[75,83] name[84,85] ([85,86] )[86,87] {[88,89] try[90,93] {[94,95] }[95,96] catch[97,102] ([103,104] name[104,105] )[105,106] {[107,108] var[109,112] name[113,114] =[115,116] num[117,118] }[119,120] return[121,127] name[128,129] }[130,131] function[132,140] name[141,142] ([142,143] )[143,144] {[145,146] try[147,150] {[151,152] }[152,153] catch[154,159] ([160,161] {[161,162] name[163,164] }[165,166] )[166,167] {[168,169] var[170,173] name[174,175] }[176,177] return[178,184] name[185,186] }[187,188] function[189,197] name[198,199] ([199,200] )[200,201] {[202,203] try[204,207] {[208,209] }[209,210] catch[211,216] ([217,218] name[218,219] )[219,220] {[221,222] var[223,226] name[227,228] ;[228,229] function[230,238] name[239,240] ([240,241] )[241,242] {[243,244] }[244,245] }[246,247] return[248,254] name[255,256] }[257,258] end=259
```

## parses: tree

```
Program[0,259] sourceType="module"
  body[0]: FunctionDeclaration[0,74]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,74]
      body[0]: TryStatement[15,63]
        block: BlockStatement[19,21]
        handler: CatchClause[22,47]
          param: Identifier[29,30] name="e"
          body: BlockStatement[32,47]
            body[0]: VariableDeclaration[34,40] kind="var"
              declarations: VariableDeclarator[38,39]
                id: Identifier[38,39] name="a"
            body[1]: ExpressionStatement[41,45]
              expression: CallExpression[41,45]
                callee: Identifier[41,42] name="x"
                arguments: Identifier[43,44] name="a"
        finalizer: BlockStatement[56,63]
          body: ExpressionStatement[58,61]
            expression: CallExpression[58,61]
              callee: Identifier[58,59] name="g"
      body[1]: ReturnStatement[64,72]
        argument: Identifier[71,72] name="a"
  body[1]: FunctionDeclaration[75,131]
    id: Identifier[84,85] name="h"
    body: BlockStatement[88,131]
      body[0]: TryStatement[90,120]
        block: BlockStatement[94,96]
        handler: CatchClause[97,120]
          param: Identifier[104,105] name="e"
          body: BlockStatement[107,120]
            body: VariableDeclaration[109,118] kind="var"
              declarations: VariableDeclarator[113,118]
                id: Identifier[113,114] name="e"
                init: Literal[117,118] value=1 raw="1"
      body[1]: ReturnStatement[121,129]
        argument: Identifier[128,129] name="e"
  body[2]: FunctionDeclaration[132,188]
    id: Identifier[141,142] name="i"
    body: BlockStatement[145,188]
      body[0]: TryStatement[147,177]
        block: BlockStatement[151,153]
        handler: CatchClause[154,177]
          param: ObjectPattern[161,166]
            properties: Property[163,164] shorthand kind="init"
              key: Identifier[163,164] name="e"
              value: Identifier[163,164] name="e"
          body: BlockStatement[168,177]
            body: VariableDeclaration[170,175] kind="var"
              declarations: VariableDeclarator[174,175]
                id: Identifier[174,175] name="b"
      body[1]: ReturnStatement[178,186]
        argument: Identifier[185,186] name="b"
  body[3]: FunctionDeclaration[189,258]
    id: Identifier[198,199] name="j"
    body: BlockStatement[202,258]
      body[0]: TryStatement[204,247]
        block: BlockStatement[208,210]
        handler: CatchClause[211,247]
          param: Identifier[218,219] name="e"
          body: BlockStatement[221,247]
            body[0]: VariableDeclaration[223,229] kind="var"
              declarations: VariableDeclarator[227,228]
                id: Identifier[227,228] name="c"
            body[1]: FunctionDeclaration[230,245]
              id: Identifier[239,240] name="k"
              body: BlockStatement[243,245]
      body[1]: ReturnStatement[248,256]
        argument: Identifier[255,256] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  try {} catch (e) {
    var a;
    x(a);
  } finally {
    g();
  }
  return a;
}
function h() {
  try {} catch (e) {
    var e = 1;
  }
  return e;
}
function i() {
  try {} catch ({ e }) {
    var b;
  }
  return b;
}
function j() {
  try {} catch (e) {
    var c;
    function k() {}
  }
  return c;
}
```

## prints {"mode":"minify"}: code

```
function f(){try{}catch(e){var a;x(a)}finally{g()}return a}function h(){try{}catch(e){var e=1}return e}function i(){try{}catch({e}){var b}return b}function j(){try{}catch(e){var c;function k(){}}return c}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){var a;g()}function h(){try{}catch(e){var e=1}return e}function i(){try{}catch({e}){var b}}function j(){var c}
```

## prints {"mode":"copy"}: code

```
function f() { try {} catch (e) { var a; x(a) } finally { g() } return a } function h() { try {} catch (e) { var e = 1 } return e } function i() { try {} catch ({ e }) { var b } return b } function j() { try {} catch (e) { var c; function k() {} } return c }

```
