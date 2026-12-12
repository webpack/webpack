## tokenizes: tokens

```
name[0,1] %[2,3] function[4,12] name[13,14] ([14,15] )[15,16] {[17,18] }[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: BinaryExpression[0,19] operator="%"
      left: Identifier[0,1] name="a"
      right: FunctionExpression[4,19]
        id: Identifier[13,14] name="f"
        body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
a % function f() {};
```

## prints {"mode":"minify"}: code

```
a%function f(){};
```

## prints {"mode":"copy"}: code

```
a %
function f() {}

```
