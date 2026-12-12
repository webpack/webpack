## tokenizes: tokens

```
if[0,2] ([2,3] name[3,6] ([6,7] )[7,8] )[8,9] debugger[9,17] ;[17,18] if[18,20] ([20,21] name[21,22] )[22,23] debugger[23,31] ;[31,32] else[32,36] name[37,40] ([40,41] )[41,42] ;[42,43] name[43,48] :[48,49] debugger[49,57] ;[57,58] for[58,61] ([61,62] ;[62,63] ;[63,64] )[64,65] debugger[65,73] ;[73,74] if[74,76] ([76,77] name[77,78] )[78,79] ;[79,80] else[80,84] name[85,88] ([88,89] )[89,90] ;[90,91] if[91,93] ([93,94] name[94,95] )[95,96] {[96,97] }[97,98] else[98,102] {[102,103] name[103,106] ([106,107] )[107,108] ;[108,109] name[109,112] ([112,113] )[113,114] }[114,115] if[115,117] ([117,118] name[118,119] ==/!=/===/!==[119,121] name[121,122] )[122,123] ;[123,124] else[124,128] name[129,130] ([130,131] )[131,132] ;[132,133] if[133,135] ([135,136] name[136,137] )[137,138] {[138,139] if[139,141] ([141,142] name[142,143] )[143,144] ;[144,145] else[145,149] name[150,153] ([153,154] )[154,155] }[155,156] else[156,160] name[161,162] ([162,163] )[163,164] ;[164,165] if[165,167] ([167,168] name[168,169] )[169,170] ;[170,171] else[171,175] if[176,178] ([178,179] name[179,180] )[180,181] name[181,182] ([182,183] )[183,184] ;[184,185] void[185,189] name[190,191] ;[191,192] void[192,196] name[197,198] ([198,199] )[199,200] ;[200,201] name[201,202] =[202,203] ([203,204] void[204,208] name[209,210] ([210,211] )[211,212] ,[212,213] num[213,214] )[214,215] ;[215,216] function[216,224] name[225,226] ([226,227] )[227,228] {[228,229] name[229,232] name[233,234] =[234,235] num[235,236] ;[236,237] void[237,241] name[242,243] ;[243,244] if[244,246] ([246,247] name[247,248] )[248,249] ;[249,250] name[250,251] ([251,252] )[252,253] }[253,254] end=254
```

## parses: tree

```
Program[0,254] sourceType="module"
  body[0]: IfStatement[0,18]
    test: CallExpression[3,8]
      callee: Identifier[3,6] name="foo"
    consequent: DebuggerStatement[9,18]
  body[1]: IfStatement[18,43]
    test: Identifier[21,22] name="x"
    consequent: DebuggerStatement[23,32]
    alternate: ExpressionStatement[37,43]
      expression: CallExpression[37,42]
        callee: Identifier[37,40] name="foo"
  body[2]: LabeledStatement[43,58]
    label: Identifier[43,48] name="label"
    body: DebuggerStatement[49,58]
  body[3]: ForStatement[58,74]
    body: DebuggerStatement[65,74]
  body[4]: IfStatement[74,91]
    test: Identifier[77,78] name="x"
    consequent: EmptyStatement[79,80]
    alternate: ExpressionStatement[85,91]
      expression: CallExpression[85,90]
        callee: Identifier[85,88] name="foo"
  body[5]: IfStatement[91,115]
    test: Identifier[94,95] name="x"
    consequent: BlockStatement[96,98]
    alternate: BlockStatement[102,115]
      body[0]: ExpressionStatement[103,109]
        expression: CallExpression[103,108]
          callee: Identifier[103,106] name="foo"
      body[1]: ExpressionStatement[109,114]
        expression: CallExpression[109,114]
          callee: Identifier[109,112] name="bar"
  body[6]: IfStatement[115,133]
    test: BinaryExpression[118,122] operator="=="
      left: Identifier[118,119] name="a"
      right: Identifier[121,122] name="b"
    consequent: EmptyStatement[123,124]
    alternate: ExpressionStatement[129,133]
      expression: CallExpression[129,132]
        callee: Identifier[129,130] name="c"
  body[7]: IfStatement[133,165]
    test: Identifier[136,137] name="p"
    consequent: BlockStatement[138,156]
      body: IfStatement[139,155]
        test: Identifier[142,143] name="x"
        consequent: EmptyStatement[144,145]
        alternate: ExpressionStatement[150,155]
          expression: CallExpression[150,155]
            callee: Identifier[150,153] name="foo"
    alternate: ExpressionStatement[161,165]
      expression: CallExpression[161,164]
        callee: Identifier[161,162] name="q"
  body[8]: IfStatement[165,185]
    test: Identifier[168,169] name="x"
    consequent: EmptyStatement[170,171]
    alternate: IfStatement[176,185]
      test: Identifier[179,180] name="y"
      consequent: ExpressionStatement[181,185]
        expression: CallExpression[181,184]
          callee: Identifier[181,182] name="z"
  body[9]: ExpressionStatement[185,192]
    expression: UnaryExpression[185,191] prefix operator="void"
      argument: Identifier[190,191] name="x"
  body[10]: ExpressionStatement[192,201]
    expression: UnaryExpression[192,200] prefix operator="void"
      argument: CallExpression[197,200]
        callee: Identifier[197,198] name="f"
  body[11]: ExpressionStatement[201,216]
    expression: AssignmentExpression[201,215] operator="="
      left: Identifier[201,202] name="x"
      right: SequenceExpression[204,214]
        expressions[0]: UnaryExpression[204,212] prefix operator="void"
          argument: CallExpression[209,212]
            callee: Identifier[209,210] name="g"
        expressions[1]: Literal[213,214] value=1 raw="1"
  body[12]: FunctionDeclaration[216,254]
    id: Identifier[225,226] name="q"
    body: BlockStatement[228,254]
      body[0]: VariableDeclaration[229,237] kind="let"
        declarations: VariableDeclarator[233,236]
          id: Identifier[233,234] name="x"
          init: Literal[235,236] value=1 raw="1"
      body[1]: ExpressionStatement[237,244]
        expression: UnaryExpression[237,243] prefix operator="void"
          argument: Identifier[242,243] name="x"
      body[2]: IfStatement[244,250]
        test: Identifier[247,248] name="x"
        consequent: EmptyStatement[249,250]
      body[3]: ExpressionStatement[250,253]
        expression: CallExpression[250,253]
          callee: Identifier[250,251] name="h"
```

## prints {"mode":"beautify"}: code

```
if (foo()) debugger;
if (x) debugger; else foo();
label: debugger;
for (;;) debugger;
if (x) ; else foo();
if (x) {} else {
  foo();
  bar();
}
if (a == b) ; else c();
if (p) {
  if (x) ; else foo();
} else q();
if (x) ; else if (y) z();
void x;
void f();
x = (void g(), 1);
function q() {
  let x = 1;
  void x;
  if (x) ;
  h();
}
```

## prints {"mode":"minify"}: code

```
if(foo())debugger;if(x)debugger;else foo();label:debugger;for(;;)debugger;if(x);else foo();if(x){}else{foo();bar()}if(a==b);else c();if(p){if(x);else foo()}else q();if(x);else if(y)z();void x;void f();x=(void g(),1);function q(){let x=1;void x;if(x);h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
foo();if(!x)foo();for(;;);if(!x)foo();if(!x)foo(),bar();if(a!=b)c();if(p){if(!x)foo()}else q();if(!x)if(y)z();x,f(),x=(g(),1);function q(){h()}
```

## prints {"mode":"copy"}: code

```
if(foo())debugger;if(x)debugger;else foo();label:debugger;for(;;)debugger;if(x);else foo();if(x){}else{foo();bar()}if(a==b);else c();if(p){if(x);else foo()}else q();if(x);else if(y)z();void x;void f();x=(void g(),1);function q(){let x=1;void x;if(x);h()}
```
