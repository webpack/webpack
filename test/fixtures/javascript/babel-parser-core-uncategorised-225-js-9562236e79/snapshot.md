## tokenizes: tokens

```
name[0,1] ,[1,2] name[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: SequenceExpression[0,4]
      expressions[0]: Identifier[0,1] name="x"
      expressions[1]: Identifier[3,4] name="y"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
x,y;
```
