## tokenizes: tokens

```
var[0,3] name[4,7] ;[7,8] function[8,16] name[17,18] ([18,19] name[19,20] )[20,21] {[21,22] name[22,25] name[26,27] =[27,28] name[28,31] ;[31,32] name[32,36] _=[36,38] name[38,39] ;[39,40] return[40,46] name[47,48] }[48,49] name[49,50] ([50,51] )[51,52] ;[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="foo"
  body[1]: FunctionDeclaration[8,49]
    id: Identifier[17,18] name="w"
    params: Identifier[19,20] name="a"
    body: BlockStatement[21,49]
      body[0]: VariableDeclaration[22,32] kind="let"
        declarations: VariableDeclarator[26,31]
          id: Identifier[26,27] name="x"
          init: Identifier[28,31] name="foo"
      body[1]: ExpressionStatement[32,40]
        expression: AssignmentExpression[32,39] operator="+="
          left: Identifier[32,36] name="slot"
          right: Identifier[38,39] name="x"
      body[2]: ReturnStatement[40,48]
        argument: Identifier[47,48] name="a"
  body[2]: ExpressionStatement[49,53]
    expression: CallExpression[49,52]
      callee: Identifier[49,50] name="w"
```

## prints {"mode":"beautify"}: code

```
var foo;
function w(a) {
  let x = foo;
  slot += x;
  return a;
}
w();
```

## prints {"mode":"minify"}: code

```
var foo;function w(a){let x=foo;slot+=x;return a}w();
```

## prints {"mode":"copy"}: code

```
var foo;function w(a){let x=foo;slot+=x;return a}w();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var foo;function w(a){let x=foo;return slot+=x,a}w();
```
