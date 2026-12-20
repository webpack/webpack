## tokenizes: tokens

```
name[0,1] ,[1,2] name[3,4] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: SequenceExpression[0,4]
      expressions[0]: Identifier[0,1] name="x"
      expressions[1]: Identifier[3,4] name="y"
```

## prints {"mode":"beautify"}: code

```
x, y;
```

## prints {"mode":"minify"}: code

```
x,y;
```

## prints {"mode":"copy"}: code

```
x, y

```
