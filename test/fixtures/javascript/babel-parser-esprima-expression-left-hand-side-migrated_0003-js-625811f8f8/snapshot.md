## tokenizes: tokens

```
new[0,3] new[4,7] name[8,11] ([11,12] )[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: NewExpression[0,13]
      callee: NewExpression[4,13]
        callee: Identifier[8,11] name="foo"
```

## prints {"mode":"beautify"}: code

```
new (new foo())();
```

## prints {"mode":"minify"}: code

```
new(new foo);
```

## prints {"mode":"copy"}: code

```
new new foo()

```
