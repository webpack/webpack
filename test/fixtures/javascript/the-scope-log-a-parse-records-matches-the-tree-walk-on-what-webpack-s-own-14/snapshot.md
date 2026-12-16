## tokenizes: tokens

```
{[0,1] name[2,5] name[6,7] ;[7,8] var[9,12] name[13,14] ;[14,15] class[16,21] name[22,23] {[24,25] }[25,26] if[27,29] ([30,31] name[31,32] )[32,33] {[34,35] }[35,36] }[37,38] name[39,40] :[40,41] {[42,43] function[44,52] name[53,54] ([54,55] )[55,56] {[57,58] }[58,59] }[60,61] ([62,63] function[63,71] name[72,73] ([73,74] )[74,75] {[76,77] }[77,78] )[78,79] ;[79,80] ([81,82] function[82,90] ([91,92] )[92,93] {[94,95] }[95,96] )[96,97] ;[97,98] ([99,100] class[100,105] {[106,107] }[107,108] )[108,109] ;[109,110] ([111,112] class[112,117] name[118,119] {[120,121] }[121,122] )[122,123] ;[123,124] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body[0]: BlockStatement[0,38]
    body[0]: VariableDeclaration[2,8] kind="let"
      declarations: VariableDeclarator[6,7]
        id: Identifier[6,7] name="a"
    body[1]: VariableDeclaration[9,15] kind="var"
      declarations: VariableDeclarator[13,14]
        id: Identifier[13,14] name="b"
    body[2]: ClassDeclaration[16,26]
      id: Identifier[22,23] name="C"
      body: ClassBody[24,26]
    body[3]: IfStatement[27,36]
      test: Identifier[31,32] name="a"
      consequent: BlockStatement[34,36]
  body[1]: LabeledStatement[39,61]
    label: Identifier[39,40] name="x"
    body: BlockStatement[42,61]
      body: FunctionDeclaration[44,59]
        id: Identifier[53,54] name="f"
        body: BlockStatement[57,59]
  body[2]: ExpressionStatement[62,80]
    expression: FunctionExpression[63,78]
      id: Identifier[72,73] name="g"
      body: BlockStatement[76,78]
  body[3]: ExpressionStatement[81,98]
    expression: FunctionExpression[82,96]
      body: BlockStatement[94,96]
  body[4]: ExpressionStatement[99,110]
    expression: ClassExpression[100,108]
      body: ClassBody[106,108]
  body[5]: ExpressionStatement[111,124]
    expression: ClassExpression[112,122]
      id: Identifier[118,119] name="K"
      body: ClassBody[120,122]
```

## prints {"mode":"beautify"}: code

```
{
  let a;
  var b;
  class C {}
  if (a) {}
}
x: {
  function f() {}
}
(function g() {});
(function () {});
(class {});
(class K {});
```

## prints {"mode":"minify"}: code

```
{let a;var b;class C{}if(a){}}x:{function f(){}}(function g(){});(function(){});(class{});(class K{});
```

## prints {"mode":"copy"}: code

```
{ let a; var b; class C {} if (a) {} } x: { function f() {} } (function g() {}); (function () {}); (class {}); (class K {});
```
