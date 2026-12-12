## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] ;[19,20] name[21,22] =[23,24] name[25,26] ([26,27] )[27,28] ;[28,29] name[30,31] ([31,32] name[32,33] )[33,34] ;[34,35] name[36,39] name[40,41] =[42,43] ([44,45] )[45,46] =>[47,49] {[50,51] }[51,52] ;[52,53] }[54,55] function[56,64] name[65,66] ([66,67] )[67,68] {[68,69] var[70,73] name[74,75] ;[75,76] name[77,78] =[79,80] name[81,82] ([82,83] )[83,84] ;[84,85] new[86,89] name[90,91] ([91,92] name[92,93] )[93,94] ;[94,95] class[96,101] name[102,103] {[104,105] }[105,106] }[107,108] function[109,117] name[118,119] ([119,120] )[120,121] {[121,122] var[123,126] name[127,128] ;[128,129] name[130,131] =[132,133] name[134,135] ([135,136] )[136,137] ;[137,138] name[139,140] ([140,141] name[141,142] )[142,143] ;[143,144] var[145,148] name[149,150] =[151,152] ([153,154] )[154,155] =>[156,158] {[159,160] }[160,161] }[162,163] end=163
```

## parses: tree

```
Program[0,163] sourceType="module"
  body[0]: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,55]
      body[0]: VariableDeclaration[14,20] kind="var"
        declarations: VariableDeclarator[18,19]
          id: Identifier[18,19] name="x"
      body[1]: ExpressionStatement[21,29]
        expression: AssignmentExpression[21,28] operator="="
          left: Identifier[21,22] name="x"
          right: CallExpression[25,28]
            callee: Identifier[25,26] name="s"
      body[2]: ExpressionStatement[30,35]
        expression: CallExpression[30,34]
          callee: Identifier[30,31] name="g"
          arguments: Identifier[32,33] name="x"
      body[3]: VariableDeclaration[36,53] kind="let"
        declarations: VariableDeclarator[40,52]
          id: Identifier[40,41] name="g"
          init: ArrowFunctionExpression[44,52]
            body: BlockStatement[50,52]
  body[1]: FunctionDeclaration[56,108]
    id: Identifier[65,66] name="h"
    body: BlockStatement[68,108]
      body[0]: VariableDeclaration[70,76] kind="var"
        declarations: VariableDeclarator[74,75]
          id: Identifier[74,75] name="x"
      body[1]: ExpressionStatement[77,85]
        expression: AssignmentExpression[77,84] operator="="
          left: Identifier[77,78] name="x"
          right: CallExpression[81,84]
            callee: Identifier[81,82] name="s"
      body[2]: ExpressionStatement[86,95]
        expression: NewExpression[86,94]
          callee: Identifier[90,91] name="C"
          arguments: Identifier[92,93] name="x"
      body[3]: ClassDeclaration[96,106]
        id: Identifier[102,103] name="C"
        body: ClassBody[104,106]
  body[2]: FunctionDeclaration[109,163]
    id: Identifier[118,119] name="i"
    body: BlockStatement[121,163]
      body[0]: VariableDeclaration[123,129] kind="var"
        declarations: VariableDeclarator[127,128]
          id: Identifier[127,128] name="x"
      body[1]: ExpressionStatement[130,138]
        expression: AssignmentExpression[130,137] operator="="
          left: Identifier[130,131] name="x"
          right: CallExpression[134,137]
            callee: Identifier[134,135] name="s"
      body[2]: ExpressionStatement[139,144]
        expression: CallExpression[139,143]
          callee: Identifier[139,140] name="k"
          arguments: Identifier[141,142] name="x"
      body[3]: VariableDeclaration[145,161] kind="var"
        declarations: VariableDeclarator[149,161]
          id: Identifier[149,150] name="k"
          init: ArrowFunctionExpression[153,161]
            body: BlockStatement[159,161]
```

## prints {"mode":"beautify"}: code

```
function f() {
  var x;
  x = s();
  g(x);
  let g = () => {};
}
function h() {
  var x;
  x = s();
  new C(x);
  class C {}
}
function i() {
  var x;
  x = s();
  k(x);
  var k = () => {};
}
```

## prints {"mode":"minify"}: code

```
function f(){var x;x=s();g(x);let g=()=>{}}function h(){var x;x=s();new C(x);class C{}}function i(){var x;x=s();k(x);var k=()=>{}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){s(),x();let x=()=>{}}function h(){s(),new x;class x{}}function i(){x(s());var x=()=>{}}
```

## prints {"mode":"copy"}: code

```
function f(){ var x; x = s(); g(x); let g = () => {}; } function h(){ var x; x = s(); new C(x); class C {} } function i(){ var x; x = s(); k(x); var k = () => {} }
```
