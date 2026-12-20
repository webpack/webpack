## tokenizes: tokens

```
name[0,1] ++/--[1,3] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: UpdateExpression[0,3] operator="--"
      argument: Identifier[0,1] name="x"
```

## prints {"mode":"beautify"}: code

```
x--;
```

## prints {"mode":"copy"}: code

```
x--

```
