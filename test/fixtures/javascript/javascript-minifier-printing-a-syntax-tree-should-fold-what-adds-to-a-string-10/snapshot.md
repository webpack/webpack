## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] var[17,20] name[21,22] =[22,23] string[23,27|24,26]="ab" ;[27,28] name[28,29] ([29,30] name[30,31] ,[31,32] name[32,33] ,[33,34] name[34,35] )[35,36] ;[36,37] function[37,45] name[46,47] ([47,48] )[48,49] {[49,50] name[50,51] =[51,52] string[52,54|53,53]="" +/-[54,55] name[55,56] }[56,57] }[57,58] name[58,59] ([59,60] )[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: FunctionDeclaration[0,58]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,58]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="g"
      body[1]: VariableDeclaration[17,28] kind="var"
        declarations: VariableDeclarator[21,27]
          id: Identifier[21,22] name="x"
          init: Literal[23,27] value="ab" raw="\"ab\""
      body[2]: ExpressionStatement[28,37]
        expression: CallExpression[28,36]
          callee: Identifier[28,29] name="h"
          arguments[0]: Identifier[30,31] name="x"
          arguments[1]: Identifier[32,33] name="x"
          arguments[2]: Identifier[34,35] name="x"
      body[3]: FunctionDeclaration[37,57]
        id: Identifier[46,47] name="g"
        body: BlockStatement[49,57]
          body: ExpressionStatement[50,56]
            expression: AssignmentExpression[50,56] operator="="
              left: Identifier[50,51] name="a"
              right: BinaryExpression[52,56] operator="+"
                left: Literal[52,54] raw="\"\""
                right: Identifier[55,56] name="x"
  body[1]: ExpressionStatement[58,61]
    expression: CallExpression[58,61]
      callee: Identifier[58,59] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  g();
  var x = "ab";
  h(x, x, x);
  function g() {
    a = "" + x;
  }
}
f();
```

## prints {"mode":"minify"}: code

```
function f(){g();var x="ab";h(x,x,x);function g(){a=""+x}}f();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){a=""+x;var x="ab";h(x,x,x)}f();
```

## prints {"mode":"copy"}: code

```
function f(){g();var x="ab";h(x,x,x);function g(){a=""+x}}f()
```
