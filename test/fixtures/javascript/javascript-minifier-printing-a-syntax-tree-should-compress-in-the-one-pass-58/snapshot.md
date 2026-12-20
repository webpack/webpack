## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] num[22,23] ;[23,24] comment[25,35|27,33|25,27]/* name[36,37] ([37,38] name[38,39] )[39,40] ;[40,41] comment[42,52|44,50|42,44]/* name[53,54] ([54,55] )[55,56] ;[56,57] }[58,59] comment[60,67|62,67|60,62]// end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: FunctionDeclaration[0,59]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,59]
      body[0]: VariableDeclaration[14,24] kind="var"
        declarations: VariableDeclarator[18,23]
          id: Identifier[18,19] name="a"
          init: Literal[22,23] value=1 raw="1"
      body[1]: ExpressionStatement[36,41]
        expression: CallExpression[36,40]
          callee: Identifier[36,37] name="g"
          arguments: Identifier[38,39] name="a"
      body[2]: ExpressionStatement[53,57]
        expression: CallExpression[53,56]
          callee: Identifier[53,54] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = 1;
  g(a);
  h();
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=1;g(a);h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":{"regexp":"keep"}}}: code

```
function f(){/* keep */g(1);h()}
```

## prints {"mode":"copy"}: code

```
function f(){ var a = 1; /* keep */ g(a); /* drop */ h(); } // tail
```
