## tokenizes: tokens

```
++/--[0,2] name[2,3] end=3
```

## parses: tree

```
Program[0,3] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: UpdateExpression[0,3] prefix operator="--"
      argument: Identifier[2,3] name="x"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
--x;
```
