## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] function[6,14] name[15,16] ([16,17] )[17,18] {[18,19] name[19,20] =[20,21] string[21,24|22,23]="1" ;[24,25] name[25,26] ([26,27] name[27,28] )[28,29] }[29,30] name[30,31] ([31,32] )[32,33] ;[33,34] function[34,42] name[43,44] ([44,45] )[45,46] {[46,47] name[47,48] ([48,49] this[49,53] )[53,54] }[54,55] name[55,56] ([56,57] )[57,58] ;[58,59] function[59,67] name[68,69] ([69,70] )[70,71] {[71,72] name[72,73] ([73,74] )[74,75] }[75,76] name[76,77] =[77,78] name[78,79] ([79,80] )[80,81] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: FunctionDeclaration[6,30]
    id: Identifier[15,16] name="f"
    body: BlockStatement[18,30]
      body[0]: ExpressionStatement[19,25]
        expression: AssignmentExpression[19,24] operator="="
          left: Identifier[19,20] name="a"
          right: Literal[21,24] value="1" raw="\"1\""
      body[1]: ExpressionStatement[25,29]
        expression: CallExpression[25,29]
          callee: Identifier[25,26] name="g"
          arguments: Identifier[27,28] name="a"
  body[2]: ExpressionStatement[30,34]
    expression: CallExpression[30,33]
      callee: Identifier[30,31] name="f"
  body[3]: FunctionDeclaration[34,55]
    id: Identifier[43,44] name="h"
    body: BlockStatement[46,55]
      body: ExpressionStatement[47,54]
        expression: CallExpression[47,54]
          callee: Identifier[47,48] name="g"
          arguments: ThisExpression[49,53]
  body[4]: ExpressionStatement[55,59]
    expression: CallExpression[55,58]
      callee: Identifier[55,56] name="h"
  body[5]: FunctionDeclaration[59,76]
    id: Identifier[68,69] name="k"
    body: BlockStatement[71,76]
      body: ExpressionStatement[72,75]
        expression: CallExpression[72,75]
          callee: Identifier[72,73] name="g"
  body[6]: ExpressionStatement[76,81]
    expression: AssignmentExpression[76,81] operator="="
      left: Identifier[76,77] name="x"
      right: CallExpression[78,81]
        callee: Identifier[78,79] name="k"
```

## prints {"mode":"beautify"}: code

```
let a;
function f() {
  a = "1";
  g(a);
}
f();
function h() {
  g(this);
}
h();
function k() {
  g();
}
x = k();
```

## prints {"mode":"minify"}: code

```
let a;function f(){a="1";g(a)}f();function h(){g(this)}h();function k(){g()}x=k();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":false}}: code

```
let a;a="1",g(a),function(){g(this)}(),x=function(){g()}();
```

## prints {"mode":"copy"}: code

```
let a;function f(){a="1";g(a)}f();function h(){g(this)}h();function k(){g()}x=k()
```
