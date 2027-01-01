## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[15,18] name[19,20] =[21,22] num[23,24] ;[24,25] return[26,32] name[33,42] [[42,43] num[43,44] ][44,45] }[46,47] function[48,56] name[57,58] ([58,59] )[59,60] {[60,61] var[62,65] name[66,67] =[68,69] num[70,71] ;[71,72] var[73,76] name[77,78] =[79,80] num[81,82] }[83,84] function[85,93] name[94,95] ([95,96] )[96,97] {[97,98] var[99,102] name[103,104] =[105,106] num[107,108] ;[108,109] name[110,114] ([114,115] string[115,118|116,117]="x" )[118,119] }[120,121] function[122,130] name[131,132] ([132,133] )[133,134] {[134,135] comment[136,146|138,144|136,138]/* var[147,150] name[151,152] =[153,154] num[155,156] }[157,158] function[159,167] name[168,169] ([169,170] )[170,171] {[171,172] {[173,174] function[175,183] name[184,189] ([189,190] )[190,191] {[192,193] }[193,194] }[195,196] var[197,200] name[201,202] =[203,204] +/-[205,206] name[206,207] ,[207,208] name[209,210] =[211,212] typeof[213,219] name[220,221] }[222,223] end=223
```

## parses: tree

```
Program[0,223] sourceType="module"
  body[0]: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,47]
      body[0]: VariableDeclaration[15,25] kind="var"
        declarations: VariableDeclarator[19,24]
          id: Identifier[19,20] name="a"
          init: Literal[23,24] value=1 raw="1"
      body[1]: ReturnStatement[26,45]
        argument: MemberExpression[33,45] computed
          object: Identifier[33,42] name="arguments"
          property: Literal[43,44] value=0 raw="0"
  body[1]: FunctionDeclaration[48,84]
    id: Identifier[57,58] name="g"
    body: BlockStatement[60,84]
      body[0]: VariableDeclaration[62,72] kind="var"
        declarations: VariableDeclarator[66,71]
          id: Identifier[66,67] name="b"
          init: Literal[70,71] value=1 raw="1"
      body[1]: VariableDeclaration[73,82] kind="var"
        declarations: VariableDeclarator[77,82]
          id: Identifier[77,78] name="b"
          init: Literal[81,82] value=2 raw="2"
  body[2]: FunctionDeclaration[85,121]
    id: Identifier[94,95] name="e"
    body: BlockStatement[97,121]
      body[0]: VariableDeclaration[99,109] kind="var"
        declarations: VariableDeclarator[103,108]
          id: Identifier[103,104] name="x"
          init: Literal[107,108] value=1 raw="1"
      body[1]: ExpressionStatement[110,119]
        expression: CallExpression[110,119]
          callee: Identifier[110,114] name="eval"
          arguments: Literal[115,118] value="x" raw="'x'"
  body[3]: FunctionDeclaration[122,158]
    id: Identifier[131,132] name="w"
    body: BlockStatement[134,158]
      body: VariableDeclaration[147,156] kind="var"
        declarations: VariableDeclarator[151,156]
          id: Identifier[151,152] name="c"
          init: Literal[155,156] value=1 raw="1"
  body[4]: FunctionDeclaration[159,223]
    id: Identifier[168,169] name="l"
    body: BlockStatement[171,223]
      body[0]: BlockStatement[173,196]
        body: FunctionDeclaration[175,194]
          id: Identifier[184,189] name="inner"
          body: BlockStatement[192,194]
      body[1]: VariableDeclaration[197,221] kind="var"
        declarations[0]: VariableDeclarator[201,207]
          id: Identifier[201,202] name="m"
          init: UnaryExpression[205,207] prefix operator="-"
            argument: Identifier[206,207] name="b"
        declarations[1]: VariableDeclarator[209,221]
          id: Identifier[209,210] name="n"
          init: UnaryExpression[213,221] prefix operator="typeof"
            argument: Identifier[220,221] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var a = 1;
  return arguments[0];
}
function g() {
  var b = 1;
  var b = 2;
}
function e() {
  var x = 1;
  eval("x");
}
function w() {
  var c = 1;
}
function l() {
  {
    function inner() {}
  }
  var m = -b, n = typeof b;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var a=1;return arguments[0]}function g(){var b=1;var b=2}function e(){var x=1;eval("x")}function w(){var c=1}function l(){{function inner(){}}var m=-b,n=typeof b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":{"regexp":"keep"}}}: code

```
function f(n){return n=1,arguments[0]}function g(){}function e(){var x=1;eval("x")}/* keep */function w(){}function l(){-b}
```

## prints {"mode":"copy"}: code

```
function f(a){ var a = 1; return arguments[0] } function g(){ var b = 1; var b = 2 } function e(){ var x = 1; eval('x') } function w(){ /* keep */ var c = 1 } function l(){ { function inner() {} } var m = -b, n = typeof b }
```
