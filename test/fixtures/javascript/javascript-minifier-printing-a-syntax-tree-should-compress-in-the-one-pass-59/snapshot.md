## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] num[22,23] ;[23,24] name[25,26] ([26,27] name[27,28] )[28,29] comment[30,40|32,38|30,32]/* }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,42]
      body[0]: VariableDeclaration[14,24] kind="var"
        declarations: VariableDeclarator[18,23]
          id: Identifier[18,19] name="a"
          init: Literal[22,23] value=1 raw="1"
      body[1]: ExpressionStatement[25,29]
        expression: CallExpression[25,29]
          callee: Identifier[25,26] name="g"
          arguments: Identifier[27,28] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = 1;
  g(a);
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=1;g(a)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":{"regexp":"keep"}}}: code

```
function f(){g(1)/* keep */}
```

## prints {"mode":"copy"}: code

```
function f(){ var a = 1; g(a) /* keep */ }
```
