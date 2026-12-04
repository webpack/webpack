## tokenizes: tokens

```
new[0,3] name[4,7] ([7,8] name[8,9] )[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: NewExpression[0,10]
      callee: Identifier[4,7] name="Set"
      arguments: Identifier[8,9] name="a"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
new Set(a);
```

## prints {"mode":"minify","compress":{"builtinsEcma":2015},"mangle":false}: code

```
new Set(a);
```
