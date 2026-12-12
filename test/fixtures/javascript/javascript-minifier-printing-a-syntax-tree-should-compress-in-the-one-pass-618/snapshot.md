## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] try[18,21] {[21,22] return[22,28] name[29,30] ([30,31] )[31,32] }[32,33] catch[33,38] {[38,39] return[39,45] name[46,47] ([47,48] )[48,49] }[49,50] else[50,54] throw[55,60] name[61,62] ([62,63] )[63,64] }[64,65] function[65,73] name[74,75] ([75,76] )[76,77] {[77,78] if[78,80] ([80,81] name[81,82] )[82,83] try[83,86] {[86,87] name[87,88] }[88,89] finally[89,96] {[96,97] return[97,103] name[104,105] ([105,106] )[106,107] }[107,108] else[108,112] throw[113,118] name[119,120] ([120,121] )[121,122] }[122,123] function[123,131] name[132,133] ([133,134] )[134,135] {[135,136] if[136,138] ([138,139] name[139,140] )[140,141] try[141,144] {[144,145] return[145,151] name[152,153] }[153,154] catch[154,159] {[159,160] name[160,161] }[161,162] else[162,166] throw[167,172] name[173,174] ([174,175] )[175,176] }[176,177] function[177,185] name[186,187] ([187,188] )[188,189] {[189,190] if[190,192] ([192,193] name[193,194] )[194,195] {[195,196] if[196,198] ([198,199] name[199,200] )[200,201] return[201,207] num[208,209] ;[209,210] else[210,214] throw[215,220] num[221,222] }[222,223] else[223,227] name[228,229] ([229,230] )[230,231] ;[231,232] name[232,233] ([233,234] )[234,235] }[235,236] function[236,244] name[245,246] ([246,247] )[247,248] {[248,249] if[249,251] ([251,252] name[252,253] )[253,254] try[254,257] {[257,258] return[258,264] num[265,266] }[266,267] finally[267,274] {[274,275] name[275,276] ([276,277] )[277,278] }[278,279] else[279,283] name[284,285] ([285,286] )[286,287] ;[287,288] name[288,289] ([289,290] )[290,291] }[291,292] end=292
```

## parses: tree

```
Program[0,292] sourceType="module"
  body[0]: FunctionDeclaration[0,65]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,65]
      body: IfStatement[13,64]
        test: Identifier[16,17] name="a"
        consequent: TryStatement[18,50]
          block: BlockStatement[21,33]
            body: ReturnStatement[22,32]
              argument: CallExpression[29,32]
                callee: Identifier[29,30] name="g"
          handler: CatchClause[33,50]
            body: BlockStatement[38,50]
              body: ReturnStatement[39,49]
                argument: CallExpression[46,49]
                  callee: Identifier[46,47] name="g"
        alternate: ThrowStatement[55,64]
          argument: CallExpression[61,64]
            callee: Identifier[61,62] name="i"
  body[1]: FunctionDeclaration[65,123]
    id: Identifier[74,75] name="k"
    body: BlockStatement[77,123]
      body: IfStatement[78,122]
        test: Identifier[81,82] name="a"
        consequent: TryStatement[83,108]
          block: BlockStatement[86,89]
            body: ExpressionStatement[87,88]
              expression: Identifier[87,88] name="b"
          finalizer: BlockStatement[96,108]
            body: ReturnStatement[97,107]
              argument: CallExpression[104,107]
                callee: Identifier[104,105] name="g"
        alternate: ThrowStatement[113,122]
          argument: CallExpression[119,122]
            callee: Identifier[119,120] name="i"
  body[2]: FunctionDeclaration[123,177]
    id: Identifier[132,133] name="m"
    body: BlockStatement[135,177]
      body: IfStatement[136,176]
        test: Identifier[139,140] name="a"
        consequent: TryStatement[141,162]
          block: BlockStatement[144,154]
            body: ReturnStatement[145,153]
              argument: Identifier[152,153] name="b"
          handler: CatchClause[154,162]
            body: BlockStatement[159,162]
              body: ExpressionStatement[160,161]
                expression: Identifier[160,161] name="c"
        alternate: ThrowStatement[167,176]
          argument: CallExpression[173,176]
            callee: Identifier[173,174] name="i"
  body[3]: FunctionDeclaration[177,236]
    id: Identifier[186,187] name="n"
    body: BlockStatement[189,236]
      body[0]: IfStatement[190,232]
        test: Identifier[193,194] name="a"
        consequent: BlockStatement[195,223]
          body: IfStatement[196,222]
            test: Identifier[199,200] name="b"
            consequent: ReturnStatement[201,210]
              argument: Literal[208,209] value=1 raw="1"
            alternate: ThrowStatement[215,222]
              argument: Literal[221,222] value=2 raw="2"
        alternate: ExpressionStatement[228,232]
          expression: CallExpression[228,231]
            callee: Identifier[228,229] name="g"
      body[1]: ExpressionStatement[232,235]
        expression: CallExpression[232,235]
          callee: Identifier[232,233] name="h"
  body[4]: FunctionDeclaration[236,292]
    id: Identifier[245,246] name="p"
    body: BlockStatement[248,292]
      body[0]: IfStatement[249,288]
        test: Identifier[252,253] name="a"
        consequent: TryStatement[254,279]
          block: BlockStatement[257,267]
            body: ReturnStatement[258,266]
              argument: Literal[265,266] value=1 raw="1"
          finalizer: BlockStatement[274,279]
            body: ExpressionStatement[275,278]
              expression: CallExpression[275,278]
                callee: Identifier[275,276] name="c"
        alternate: ExpressionStatement[284,288]
          expression: CallExpression[284,287]
            callee: Identifier[284,285] name="g"
      body[1]: ExpressionStatement[288,291]
        expression: CallExpression[288,291]
          callee: Identifier[288,289] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (a) try {
    return g();
  } catch {
    return g();
  } else throw i();
}
function k() {
  if (a) try {
    b;
  } finally {
    return g();
  } else throw i();
}
function m() {
  if (a) try {
    return b;
  } catch {
    c;
  } else throw i();
}
function n() {
  if (a) {
    if (b) return 1; else throw 2;
  } else g();
  h();
}
function p() {
  if (a) try {
    return 1;
  } finally {
    c();
  } else g();
  h();
}
```

## prints {"mode":"minify"}: code

```
function f(){if(a)try{return g()}catch{return g()}else throw i()}function k(){if(a)try{b}finally{return g()}else throw i()}function m(){if(a)try{return b}catch{c}else throw i()}function n(){if(a){if(b)return 1;else throw 2}else g();h()}function p(){if(a)try{return 1}finally{c()}else g();h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(a)try{return g()}catch{return g()}throw i()}function k(){if(a)try{b}finally{return g()}throw i()}function m(){if(!a)throw i();try{return b}catch{c}}function n(){if(a){if(b)return 1;throw 2}g();h()}function p(){if(a)try{return 1}finally{c()}g();h()}
```

## prints {"mode":"copy"}: code

```
function f(){if(a)try{return g()}catch{return g()}else throw i()}function k(){if(a)try{b}finally{return g()}else throw i()}function m(){if(a)try{return b}catch{c}else throw i()}function n(){if(a){if(b)return 1;else throw 2}else g();h()}function p(){if(a)try{return 1}finally{c()}else g();h()}
```
