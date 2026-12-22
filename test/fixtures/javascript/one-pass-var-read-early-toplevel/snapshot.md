## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,20] .[20,21] name[21,24] ([24,25] name[25,26] )[26,27] }[27,28] function[28,36] name[37,38] ([38,39] )[39,40] {[40,41] name[41,42] ([42,43] )[43,44] }[44,45] while[45,50] ([50,51] name[51,52] ([52,53] )[53,54] )[54,55] ;[55,56] var[56,59] name[60,61] =[61,62] num[62,63] ;[63,64] name[64,65] ([65,66] )[66,67] ;[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: FunctionDeclaration[0,28]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,28]
      body: ExpressionStatement[13,27]
        expression: CallExpression[13,27]
          callee: MemberExpression[13,24]
            object: Identifier[13,20] name="console"
            property: Identifier[21,24] name="log"
          arguments: Identifier[25,26] name="a"
  body[1]: FunctionDeclaration[28,45]
    id: Identifier[37,38] name="g"
    body: BlockStatement[40,45]
      body: ExpressionStatement[41,44]
        expression: CallExpression[41,44]
          callee: Identifier[41,42] name="f"
  body[2]: WhileStatement[45,56]
    test: CallExpression[51,54]
      callee: Identifier[51,52] name="g"
    body: EmptyStatement[55,56]
  body[3]: VariableDeclaration[56,64] kind="var"
    declarations: VariableDeclarator[60,63]
      id: Identifier[60,61] name="a"
      init: Literal[62,63] value=1 raw="1"
  body[4]: ExpressionStatement[64,68]
    expression: CallExpression[64,67]
      callee: Identifier[64,65] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  console.log(a);
}
function g() {
  f();
}
while (g()) ;
var a = 1;
f();
```

## prints {"mode":"minify"}: code

```
function f(){console.log(a)}function g(){f()}while(g());var a=1;f();
```

## prints {"mode":"copy"}: code

```
function f(){console.log(a)}function g(){f()}while(g());var a=1;f();

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function f(){console.log(a)}function g(){f()}for(;g(););var a=1;f();
```
