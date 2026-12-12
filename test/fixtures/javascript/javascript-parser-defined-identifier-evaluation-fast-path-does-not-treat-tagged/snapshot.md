## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] }[13,14] name[15,16] ([16,17] )[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body[0]: FunctionDeclaration[0,14]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,14]
  body[1]: ExpressionStatement[15,19]
    expression: CallExpression[15,18]
      callee: Identifier[15,16] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {}
f();
```

## prints {"mode":"minify"}: code

```
function f(){}f();
```

## prints {"mode":"copy"}: code

```
function f(){} f();
```
