## tokenizes: tokens

```
++/--[0,2] name[2,3] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: UpdateExpression[0,3] prefix operator="--"
      argument: Identifier[2,3] name="x"
```

## prints {"mode":"beautify"}: code

```
--x;
```

## prints {"mode":"copy"}: code

```
--x

```
