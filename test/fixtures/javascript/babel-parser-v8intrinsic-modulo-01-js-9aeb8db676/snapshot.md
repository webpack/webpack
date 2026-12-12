## tokenizes: tokens

```
name[0,3] %[3,4] name[4,7] ([7,8] )[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: BinaryExpression[0,9] operator="%"
      left: Identifier[0,3] name="foo"
      right: CallExpression[4,9]
        callee: Identifier[4,7] name="bar"
```

## prints {"mode":"beautify"}: code

```
foo % bar();
```

## prints {"mode":"minify"}: code

```
foo%bar();
```

## prints {"mode":"copy"}: code

```
foo%bar()

```
