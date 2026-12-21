## tokenizes: tokens

```
var[0,3] name[4,7] ;[7,8] function[8,16] name[17,18] ([18,19] name[19,20] )[20,21] {[21,22] name[22,25] name[26,27] =[27,28] name[28,31] ;[31,32] name[32,33] _=[33,35] name[35,36] ;[36,37] return[37,43] name[44,45] }[45,46] function[46,54] name[55,56] ([56,57] name[57,58] )[58,59] {[59,60] name[60,63] name[64,65] =[65,66] name[66,69] ;[69,70] name[70,71] _=[71,74] name[74,75] ;[75,76] return[76,82] name[83,84] }[84,85] function[85,93] name[94,95] ([95,96] name[96,97] )[97,98] {[98,99] name[99,102] name[103,104] =[104,105] name[105,106] ([106,107] )[107,108] ;[108,109] name[109,110] _=[110,112] name[112,113] ;[113,114] return[114,120] name[121,122] }[122,123] name[123,124] ([124,125] )[125,126] ,[126,127] name[127,128] ([128,129] )[129,130] ,[130,131] name[131,132] ([132,133] )[133,134] ;[134,135] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="foo"
  body[1]: FunctionDeclaration[8,46]
    id: Identifier[17,18] name="w"
    params: Identifier[19,20] name="a"
    body: BlockStatement[21,46]
      body[0]: VariableDeclaration[22,32] kind="let"
        declarations: VariableDeclarator[26,31]
          id: Identifier[26,27] name="x"
          init: Identifier[28,31] name="foo"
      body[1]: ExpressionStatement[32,37]
        expression: AssignmentExpression[32,36] operator="+="
          left: Identifier[32,33] name="a"
          right: Identifier[35,36] name="x"
      body[2]: ReturnStatement[37,45]
        argument: Identifier[44,45] name="a"
  body[2]: FunctionDeclaration[46,85]
    id: Identifier[55,56] name="v"
    params: Identifier[57,58] name="a"
    body: BlockStatement[59,85]
      body[0]: VariableDeclaration[60,70] kind="let"
        declarations: VariableDeclarator[64,69]
          id: Identifier[64,65] name="x"
          init: Identifier[66,69] name="foo"
      body[1]: ExpressionStatement[70,76]
        expression: AssignmentExpression[70,75] operator="||="
          left: Identifier[70,71] name="a"
          right: Identifier[74,75] name="x"
      body[2]: ReturnStatement[76,84]
        argument: Identifier[83,84] name="a"
  body[3]: FunctionDeclaration[85,123]
    id: Identifier[94,95] name="u"
    params: Identifier[96,97] name="a"
    body: BlockStatement[98,123]
      body[0]: VariableDeclaration[99,109] kind="let"
        declarations: VariableDeclarator[103,108]
          id: Identifier[103,104] name="x"
          init: CallExpression[105,108]
            callee: Identifier[105,106] name="g"
      body[1]: ExpressionStatement[109,114]
        expression: AssignmentExpression[109,113] operator="+="
          left: Identifier[109,110] name="a"
          right: Identifier[112,113] name="x"
      body[2]: ReturnStatement[114,122]
        argument: Identifier[121,122] name="a"
  body[4]: ExpressionStatement[123,135]
    expression: SequenceExpression[123,134]
      expressions[0]: CallExpression[123,126]
        callee: Identifier[123,124] name="w"
      expressions[1]: CallExpression[127,130]
        callee: Identifier[127,128] name="v"
      expressions[2]: CallExpression[131,134]
        callee: Identifier[131,132] name="u"
```

## prints {"mode":"beautify"}: code

```
var foo;
function w(a) {
  let x = foo;
  a += x;
  return a;
}
function v(a) {
  let x = foo;
  a ||= x;
  return a;
}
function u(a) {
  let x = g();
  a += x;
  return a;
}
w(), v(), u();
```

## prints {"mode":"minify"}: code

```
var foo;function w(a){let x=foo;a+=x;return a}function v(a){let x=foo;a||=x;return a}function u(a){let x=g();a+=x;return a}w(),v(),u();
```

## prints {"mode":"copy"}: code

```
var foo;function w(a){let x=foo;a+=x;return a}function v(a){let x=foo;a||=x;return a}function u(a){let x=g();a+=x;return a}w(),v(),u();
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2021}: code

```
var foo;function w(a){return a+=foo}function v(a){return a||=foo}function u(a){return a+=g()}w(),v(),u();
```
