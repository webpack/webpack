## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,16] ([16,17] )[17,18] ;[18,19] }[20,21] function[22,30] name[31,32] ([32,33] )[33,34] {[35,36] name[37,44] .[44,45] name[45,48] ([48,49] num[49,50] )[50,51] ;[51,52] }[53,54] function[55,63] name[64,65] ([65,66] )[66,67] {[68,69] function[70,78] name[79,80] ([80,81] )[81,82] {[83,84] name[85,92] .[92,93] name[93,96] ([96,97] num[97,98] )[98,99] ;[99,100] }[101,102] name[103,104] ([104,105] )[105,106] ;[106,107] name[108,109] ([109,110] )[110,111] ;[111,112] }[113,114] name[115,116] ([116,117] )[117,118] ;[118,119] name[120,121] ([121,122] )[122,123] ;[123,124] var[125,128] name[129,130] =[131,132] name[133,134] ([134,135] )[135,136] ;[136,137] function[138,146] name[147,148] ([148,149] )[149,150] {[151,152] name[153,154] ([154,155] )[155,156] ;[156,157] }[158,159] function[160,168] name[169,170] ([170,171] )[171,172] {[173,174] name[175,182] .[182,183] name[183,186] ([186,187] name[187,188] )[188,189] ;[189,190] }[191,192] function[193,201] name[202,203] ([203,204] )[204,205] {[206,207] var[208,211] name[212,213] =[214,215] num[216,217] ;[217,218] function[219,227] name[228,229] ([229,230] )[230,231] {[232,233] name[234,241] .[241,242] name[242,245] ([245,246] name[246,247] )[247,248] ;[248,249] }[250,251] name[252,253] ([253,254] )[254,255] ;[255,256] name[257,258] ([258,259] )[259,260] ;[260,261] name[262,263] ([263,264] )[264,265] ;[265,266] }[267,268] name[269,270] ([270,271] )[271,272] ;[272,273] name[274,275] ([275,276] )[276,277] ;[277,278] end=279
```

## parses: tree

```
Program[0,279] sourceType="module"
  body[0]: FunctionDeclaration[0,21]
    id: Identifier[9,10] name="x"
    body: BlockStatement[13,21]
      body: ExpressionStatement[15,19]
        expression: CallExpression[15,18]
          callee: Identifier[15,16] name="y"
  body[1]: FunctionDeclaration[22,54]
    id: Identifier[31,32] name="y"
    body: BlockStatement[35,54]
      body: ExpressionStatement[37,52]
        expression: CallExpression[37,51]
          callee: MemberExpression[37,48]
            object: Identifier[37,44] name="console"
            property: Identifier[45,48] name="log"
          arguments: Literal[49,50] value=1 raw="1"
  body[2]: FunctionDeclaration[55,114]
    id: Identifier[64,65] name="z"
    body: BlockStatement[68,114]
      body[0]: FunctionDeclaration[70,102]
        id: Identifier[79,80] name="y"
        body: BlockStatement[83,102]
          body: ExpressionStatement[85,100]
            expression: CallExpression[85,99]
              callee: MemberExpression[85,96]
                object: Identifier[85,92] name="console"
                property: Identifier[93,96] name="log"
              arguments: Literal[97,98] value=2 raw="2"
      body[1]: ExpressionStatement[103,107]
        expression: CallExpression[103,106]
          callee: Identifier[103,104] name="x"
      body[2]: ExpressionStatement[108,112]
        expression: CallExpression[108,111]
          callee: Identifier[108,109] name="y"
  body[3]: ExpressionStatement[115,119]
    expression: CallExpression[115,118]
      callee: Identifier[115,116] name="z"
  body[4]: ExpressionStatement[120,124]
    expression: CallExpression[120,123]
      callee: Identifier[120,121] name="z"
  body[5]: VariableDeclaration[125,137] kind="var"
    declarations: VariableDeclarator[129,136]
      id: Identifier[129,130] name="q"
      init: CallExpression[133,136]
        callee: Identifier[133,134] name="g"
  body[6]: FunctionDeclaration[138,159]
    id: Identifier[147,148] name="a"
    body: BlockStatement[151,159]
      body: ExpressionStatement[153,157]
        expression: CallExpression[153,156]
          callee: Identifier[153,154] name="b"
  body[7]: FunctionDeclaration[160,192]
    id: Identifier[169,170] name="b"
    body: BlockStatement[173,192]
      body: ExpressionStatement[175,190]
        expression: CallExpression[175,189]
          callee: MemberExpression[175,186]
            object: Identifier[175,182] name="console"
            property: Identifier[183,186] name="log"
          arguments: Identifier[187,188] name="q"
  body[8]: FunctionDeclaration[193,268]
    id: Identifier[202,203] name="c"
    body: BlockStatement[206,268]
      body[0]: VariableDeclaration[208,218] kind="var"
        declarations: VariableDeclarator[212,217]
          id: Identifier[212,213] name="q"
          init: Literal[216,217] value=3 raw="3"
      body[1]: FunctionDeclaration[219,251]
        id: Identifier[228,229] name="b"
        body: BlockStatement[232,251]
          body: ExpressionStatement[234,249]
            expression: CallExpression[234,248]
              callee: MemberExpression[234,245]
                object: Identifier[234,241] name="console"
                property: Identifier[242,245] name="log"
              arguments: Identifier[246,247] name="q"
      body[2]: ExpressionStatement[252,256]
        expression: CallExpression[252,255]
          callee: Identifier[252,253] name="a"
      body[3]: ExpressionStatement[257,261]
        expression: CallExpression[257,260]
          callee: Identifier[257,258] name="b"
      body[4]: ExpressionStatement[262,266]
        expression: CallExpression[262,265]
          callee: Identifier[262,263] name="b"
  body[9]: ExpressionStatement[269,273]
    expression: CallExpression[269,272]
      callee: Identifier[269,270] name="c"
  body[10]: ExpressionStatement[274,278]
    expression: CallExpression[274,277]
      callee: Identifier[274,275] name="c"
```

## prints {"mode":"beautify"}: code

```
function x() {
  y();
}
function y() {
  console.log(1);
}
function z() {
  function y() {
    console.log(2);
  }
  x();
  y();
}
z();
z();
var q = g();
function a() {
  b();
}
function b() {
  console.log(q);
}
function c() {
  var q = 3;
  function b() {
    console.log(q);
  }
  a();
  b();
  b();
}
c();
c();
```

## prints {"mode":"minify"}: code

```
function x(){y()}function y(){console.log(1)}function z(){function y(){console.log(2)}x();y()}z();z();var q=g();function a(){b()}function b(){console.log(q)}function c(){var q=3;function b(){console.log(q)}a();b();b()}c();c();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function z(){console.log(1),console.log(2)}z(),z();var q=g();function a(){b()}function b(){console.log(q)}function c(){function b(){console.log(3)}a(),b(),b()}c(),c();
```

## prints {"mode":"copy"}: code

```
function x() { y(); }
function y() { console.log(1); }
function z() { function y() { console.log(2); } x(); y(); }
z(); z();
var q = g();
function a() { b(); }
function b() { console.log(q); }
function c() { var q = 3; function b() { console.log(q); } a(); b(); b(); }
c(); c();

```
