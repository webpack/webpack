## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] ([24,25] name[25,26] ,[26,27] name[27,28] )[28,29] +/-[29,30] name[30,31] }[31,32] function[32,40] name[41,42] ([42,43] name[43,44] )[44,45] {[45,46] var[46,49] name[50,51] =[51,52] name[52,53] .[53,54] name[54,55] ;[55,56] name[56,62] ([62,63] name[63,64] )[64,65] ([65,66] num[66,67] )[67,68] }[68,69] name[69,75] ([75,76] num[76,81]=null )[81,82] ([82,83] num[83,84] )[84,85] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body[0]: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,32]
      body[0]: VariableDeclaration[14,24] kind="var"
        declarations: VariableDeclarator[18,23]
          id: Identifier[18,19] name="x"
          init: CallExpression[20,23]
            callee: Identifier[20,21] name="g"
      body[1]: ExpressionStatement[24,31]
        expression: BinaryExpression[24,31] operator="+"
          left: SequenceExpression[25,28]
            expressions[0]: Identifier[25,26] name="a"
            expressions[1]: Identifier[27,28] name="x"
          right: Identifier[30,31] name="c"
  body[1]: FunctionDeclaration[32,69]
    id: Identifier[41,42] name="k"
    params: Identifier[43,44] name="a"
    body: BlockStatement[45,69]
      body[0]: VariableDeclaration[46,56] kind="var"
        declarations: VariableDeclarator[50,55]
          id: Identifier[50,51] name="x"
          init: MemberExpression[52,55]
            object: Identifier[52,53] name="a"
            property: Identifier[54,55] name="b"
      body[1]: ExpressionStatement[56,68]
        expression: CallExpression[56,68]
          callee: CallExpression[56,65]
            callee: Identifier[56,62] name="Object"
            arguments: Identifier[63,64] name="x"
          arguments: Literal[66,67] value=1 raw="1"
  body[2]: ExpressionStatement[69,85]
    expression: CallExpression[69,85]
      callee: CallExpression[69,82]
        callee: Identifier[69,75] name="Object"
        arguments: Literal[76,81] value=null raw="1e999"
      arguments: Literal[83,84] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var x = g();
  (a, x) + c;
}
function k(a) {
  var x = a.b;
  Object(x)(1);
}
Object(1 / 0)(1);
```

## prints {"mode":"minify"}: code

```
function f(a){var x=g();(a,x)+c}function k(a){var x=a.b;Object(x)(1)}Object(1/0)(1);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){g()+c}function k(a){Object(a.b)(1)}Object(1/0)(1);
```

## prints {"mode":"copy"}: code

```
function f(a){var x=g();(a,x)+c}function k(a){var x=a.b;Object(x)(1)}Object(1e999)(1)
```
