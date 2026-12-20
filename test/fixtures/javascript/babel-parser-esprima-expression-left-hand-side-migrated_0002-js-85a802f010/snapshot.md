## tokenizes: tokens

```
new[0,3] new[4,7] name[8,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: NewExpression[0,11]
      callee: NewExpression[4,11]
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
new new foo

```
