## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] name[9,12] name[13,14] =[15,16] name[17,18] ([18,19] )[19,20] ;[20,21] name[22,23] ([23,24] name[24,25] ,[25,26] name[27,28] )[28,29] }[30,31] if[32,34] ([35,36] name[36,37] )[37,38] {[39,40] const[41,46] name[47,48] =[49,50] name[51,52] ([52,53] )[53,54] ;[54,55] name[56,57] ([57,58] name[58,59] ,[59,60] name[61,62] )[62,63] }[64,65] if[66,68] ([69,70] name[70,71] )[71,72] {[73,74] var[75,78] name[79,80] =[81,82] num[83,84] }[85,86] if[87,89] ([90,91] name[91,92] )[92,93] {[94,95] class[96,101] name[102,103] {[104,105] }[105,106] name[107,108] ([108,109] name[109,110] )[110,111] }[112,113] if[114,116] ([117,118] name[118,119] )[119,120] {[121,122] function[123,131] name[132,133] ([133,134] )[134,135] {[136,137] }[137,138] }[139,140] if[141,143] ([144,145] name[145,146] )[146,147] {[148,149] }[149,150] if[151,153] ([154,155] name[155,156] )[156,157] {[158,159] name[160,161] ([161,162] )[162,163] ;[163,164] name[165,166] ([166,167] )[167,168] }[169,170] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body[0]: IfStatement[0,31]
    test: Identifier[4,5] name="a"
    consequent: BlockStatement[7,31]
      body[0]: VariableDeclaration[9,21] kind="let"
        declarations: VariableDeclarator[13,20]
          id: Identifier[13,14] name="x"
          init: CallExpression[17,20]
            callee: Identifier[17,18] name="h"
      body[1]: ExpressionStatement[22,29]
        expression: CallExpression[22,29]
          callee: Identifier[22,23] name="f"
          arguments[0]: Identifier[24,25] name="x"
          arguments[1]: Identifier[27,28] name="x"
  body[1]: IfStatement[32,65]
    test: Identifier[36,37] name="a"
    consequent: BlockStatement[39,65]
      body[0]: VariableDeclaration[41,55] kind="const"
        declarations: VariableDeclarator[47,54]
          id: Identifier[47,48] name="y"
          init: CallExpression[51,54]
            callee: Identifier[51,52] name="h"
      body[1]: ExpressionStatement[56,63]
        expression: CallExpression[56,63]
          callee: Identifier[56,57] name="f"
          arguments[0]: Identifier[58,59] name="y"
          arguments[1]: Identifier[61,62] name="y"
  body[2]: IfStatement[66,86]
    test: Identifier[70,71] name="a"
    consequent: BlockStatement[73,86]
      body: VariableDeclaration[75,84] kind="var"
        declarations: VariableDeclarator[79,84]
          id: Identifier[79,80] name="z"
          init: Literal[83,84] value=1 raw="1"
  body[3]: IfStatement[87,113]
    test: Identifier[91,92] name="a"
    consequent: BlockStatement[94,113]
      body[0]: ClassDeclaration[96,106]
        id: Identifier[102,103] name="C"
        body: ClassBody[104,106]
      body[1]: ExpressionStatement[107,111]
        expression: CallExpression[107,111]
          callee: Identifier[107,108] name="f"
          arguments: Identifier[109,110] name="C"
  body[4]: IfStatement[114,140]
    test: Identifier[118,119] name="a"
    consequent: BlockStatement[121,140]
      body: FunctionDeclaration[123,138]
        id: Identifier[132,133] name="g"
        body: BlockStatement[136,138]
  body[5]: IfStatement[141,150]
    test: Identifier[145,146] name="a"
    consequent: BlockStatement[148,150]
  body[6]: IfStatement[151,170]
    test: Identifier[155,156] name="a"
    consequent: BlockStatement[158,170]
      body[0]: ExpressionStatement[160,164]
        expression: CallExpression[160,163]
          callee: Identifier[160,161] name="b"
      body[1]: ExpressionStatement[165,168]
        expression: CallExpression[165,168]
          callee: Identifier[165,166] name="c"
```

## prints {"mode":"beautify"}: code

```
if (a) {
  let x = h();
  f(x, x);
}
if (a) {
  const y = h();
  f(y, y);
}
if (a) {
  var z = 1;
}
if (a) {
  class C {}
  f(C);
}
if (a) {
  function g() {}
}
if (a) {}
if (a) {
  b();
  c();
}
```

## prints {"mode":"minify"}: code

```
if(a){let x=h();f(x,x)}if(a){const y=h();f(y,y)}if(a){var z=1}if(a){class C{}f(C)}if(a){function g(){}}if(a){}if(a){b();c()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
if(a){let i=h();f(i,i)}if(a){let n=h();f(n,n)}if(a)var z=1;if(a){class s{}f(s)}if(a){function g(){}}a;if(a)b(),c();
```

## prints {"mode":"copy"}: code

```
if (a) { let x = h(); f(x, x) } if (a) { const y = h(); f(y, y) } if (a) { var z = 1 } if (a) { class C {} f(C) } if (a) { function g() {} } if (a) {} if (a) { b(); c() }
```
