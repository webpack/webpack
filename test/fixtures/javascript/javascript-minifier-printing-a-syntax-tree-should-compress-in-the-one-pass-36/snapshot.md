## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[15,18] name[19,20] =[21,22] name[23,24] ([24,25] )[25,26] ;[26,27] var[28,31] name[32,33] =[34,35] name[36,37] }[38,39] function[40,48] name[49,50] ([50,51] )[51,52] {[53,54] var[55,58] name[59,60] ;[60,61] name[62,63] =[64,65] name[66,67] ([67,68] )[68,69] ;[69,70] var[71,74] name[75,76] =[77,78] name[79,80] }[81,82] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="g"
    body: BlockStatement[13,39]
      body[0]: VariableDeclaration[15,27] kind="var"
        declarations: VariableDeclarator[19,26]
          id: Identifier[19,20] name="a"
          init: CallExpression[23,26]
            callee: Identifier[23,24] name="f"
      body[1]: VariableDeclaration[28,37] kind="var"
        declarations: VariableDeclarator[32,37]
          id: Identifier[32,33] name="b"
          init: Identifier[36,37] name="a"
  body[1]: FunctionDeclaration[40,82]
    id: Identifier[49,50] name="h"
    body: BlockStatement[53,82]
      body[0]: VariableDeclaration[55,61] kind="var"
        declarations: VariableDeclarator[59,60]
          id: Identifier[59,60] name="x"
      body[1]: ExpressionStatement[62,70]
        expression: AssignmentExpression[62,69] operator="="
          left: Identifier[62,63] name="x"
          right: CallExpression[66,69]
            callee: Identifier[66,67] name="f"
      body[2]: VariableDeclaration[71,80] kind="var"
        declarations: VariableDeclarator[75,80]
          id: Identifier[75,76] name="b"
          init: Identifier[79,80] name="x"
```

## prints {"mode":"beautify"}: code

```
function g() {
  var a = f();
  var b = a;
}
function h() {
  var x;
  x = f();
  var b = x;
}
```

## prints {"mode":"minify"}: code

```
function g(){var a=f();var b=a}function h(){var x;x=f();var b=x}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function g(){f()}function h(){f()}
```

## prints {"mode":"copy"}: code

```
function g() { var a = f(); var b = a } function h() { var x; x = f(); var b = x }
```
