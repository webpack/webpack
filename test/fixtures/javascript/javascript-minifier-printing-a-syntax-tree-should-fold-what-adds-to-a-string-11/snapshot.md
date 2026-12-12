## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,22] =[22,23] string[23,28|24,27]="abc" ;[28,29] name[29,30] ([30,31] )[31,32] ;[32,33] function[33,41] name[42,43] ([43,44] )[44,45] {[45,46] name[46,47] =[47,48] name[48,53] +/-[53,54] string[54,58|55,57]=" y" }[58,59] }[59,60] name[60,61] ([61,62] )[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: FunctionDeclaration[0,60]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,60]
      body[0]: VariableDeclaration[13,29] kind="var"
        declarations: VariableDeclarator[17,28]
          id: Identifier[17,22] name="value"
          init: Literal[23,28] value="abc" raw="\"abc\""
      body[1]: ExpressionStatement[29,33]
        expression: CallExpression[29,32]
          callee: Identifier[29,30] name="g"
      body[2]: FunctionDeclaration[33,59]
        id: Identifier[42,43] name="g"
        body: BlockStatement[45,59]
          body: ExpressionStatement[46,58]
            expression: AssignmentExpression[46,58] operator="="
              left: Identifier[46,47] name="a"
              right: BinaryExpression[48,58] operator="+"
                left: Identifier[48,53] name="value"
                right: Literal[54,58] value=" y" raw="\" y\""
  body[1]: ExpressionStatement[60,63]
    expression: CallExpression[60,63]
      callee: Identifier[60,61] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var value = "abc";
  g();
  function g() {
    a = value + " y";
  }
}
f();
```

## prints {"mode":"minify"}: code

```
function f(){var value="abc";g();function g(){a=value+" y"}}f();
```

## prints {"mode":"minify","compress":{"unused":false},"mangle":false}: code

```
function f(){var value="abc";g();function g(){a="abc y"}}f();
```

## prints {"mode":"copy"}: code

```
function f(){var value="abc";g();function g(){a=value+" y"}}f()
```
