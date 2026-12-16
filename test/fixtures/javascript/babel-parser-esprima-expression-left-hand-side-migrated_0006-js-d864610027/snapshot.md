## tokenizes: tokens

```
new[0,3] name[4,7] .[7,8] name[8,11] ([11,12] )[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: NewExpression[0,13]
      callee: MemberExpression[4,11]
        object: Identifier[4,7] name="foo"
        property: Identifier[8,11] name="bar"
```

## prints {"mode":"beautify"}: code

```
new foo.bar();
```

## prints {"mode":"copy"}: code

```
new foo.bar()

```

## prints {"mode":"minify"}: code

```
new foo.bar;
```
