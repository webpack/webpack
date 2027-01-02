## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] }[9,10] name[11,12] ;[12,13] function[14,22] name[23,24] ([24,25] )[25,26] {[27,28] name[29,32] name[33,34] =[35,36] name[37,38] ([38,39] )[39,40] ;[40,41] name[42,43] ;[43,44] name[45,46] ([46,47] name[47,48] )[48,49] ;[49,50] }[51,52] comment[53,128|55,128|53,55]// function[129,137] name[138,139] ([139,140] )[140,141] {[142,143] name[144,145] ;[145,146] name[147,150] name[151,152] =[153,154] num[155,156] ;[156,157] }[158,159] function[160,168] name[169,170] ([170,171] name[171,172] )[172,173] {[174,175] switch[176,182] ([183,184] name[184,185] )[185,186] {[187,188] case[189,193] num[194,195] :[195,196] name[197,200] name[201,202] =[203,204] name[205,206] ([206,207] )[207,208] ;[208,209] break[210,215] ;[215,216] case[217,221] num[222,223] :[223,224] name[225,226] ;[226,227] }[228,229] }[230,231] function[232,240] name[241,242] ([242,243] )[243,244] {[245,246] for[247,250] ([251,252] ;[252,253] ;[253,254] )[254,255] {[256,257] name[258,259] ;[259,260] name[261,264] name[265,266] =[267,268] num[269,270] ;[270,271] }[272,273] }[274,275] end=276
```

## parses: tree

```
Program[0,276] sourceType="module"
  body[0]: ClassDeclaration[0,10]
    id: Identifier[6,7] name="S"
    body: ClassBody[8,10]
  body[1]: ExpressionStatement[11,13]
    expression: Identifier[11,12] name="S"
  body[2]: FunctionDeclaration[14,52]
    id: Identifier[23,24] name="f"
    body: BlockStatement[27,52]
      body[0]: VariableDeclaration[29,41] kind="let"
        declarations: VariableDeclarator[33,40]
          id: Identifier[33,34] name="x"
          init: CallExpression[37,40]
            callee: Identifier[37,38] name="g"
      body[1]: ExpressionStatement[42,44]
        expression: Identifier[42,43] name="x"
      body[2]: ExpressionStatement[45,50]
        expression: CallExpression[45,49]
          callee: Identifier[45,46] name="h"
          arguments: Identifier[47,48] name="x"
  body[3]: FunctionDeclaration[129,159]
    id: Identifier[138,139] name="k"
    body: BlockStatement[142,159]
      body[0]: ExpressionStatement[144,146]
        expression: Identifier[144,145] name="y"
      body[1]: VariableDeclaration[147,157] kind="let"
        declarations: VariableDeclarator[151,156]
          id: Identifier[151,152] name="y"
          init: Literal[155,156] value=1 raw="1"
  body[4]: FunctionDeclaration[160,231]
    id: Identifier[169,170] name="m"
    params: Identifier[171,172] name="a"
    body: BlockStatement[174,231]
      body: SwitchStatement[176,229]
        discriminant: Identifier[184,185] name="a"
        cases[0]: SwitchCase[189,216]
          test: Literal[194,195] value=1 raw="1"
          consequent[0]: VariableDeclaration[197,209] kind="let"
            declarations: VariableDeclarator[201,208]
              id: Identifier[201,202] name="z"
              init: CallExpression[205,208]
                callee: Identifier[205,206] name="g"
          consequent[1]: BreakStatement[210,216]
        cases[1]: SwitchCase[217,227]
          test: Literal[222,223] value=2 raw="2"
          consequent: ExpressionStatement[225,227]
            expression: Identifier[225,226] name="z"
  body[5]: FunctionDeclaration[232,275]
    id: Identifier[241,242] name="n"
    body: BlockStatement[245,275]
      body: ForStatement[247,273]
        body: BlockStatement[256,273]
          body[0]: ExpressionStatement[258,260]
            expression: Identifier[258,259] name="w"
          body[1]: VariableDeclaration[261,271] kind="let"
            declarations: VariableDeclarator[265,270]
              id: Identifier[265,266] name="w"
              init: Literal[269,270] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class S {}
S;
function f() {
  let x = g();
  x;
  h(x);
}
function k() {
  y;
  let y = 1;
}
function m(a) {
  switch (a) {
    case 1:
      let z = g();
      break;
    case 2:
      z;
  }
}
function n() {
  for (;;) {
    w;
    let w = 1;
  }
}
```

## prints {"mode":"minify"}: code

```
class S{}S;function f(){let x=g();x;h(x)}function k(){y;let y=1}function m(a){switch(a){case 1:let z=g();break;case 2:z}}function n(){for(;;){w;let w=1}}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
class S{}function f(){let x=g();h(x)}function k(){y;let y=1}function m(a){switch(a){case 1:let z=g();break;case 2:z}}function n(){for(;;){w;let w=1}}
```

## prints {"mode":"copy"}: code

```
class S {}
S;
function f() { let x = g(); x; h(x); }
// Read before its declaration, or where a case may skip it, a name throws.
function k() { y; let y = 1; }
function m(a) { switch (a) { case 1: let z = g(); break; case 2: z; } }
function n() { for (;;) { w; let w = 1; } }

```
