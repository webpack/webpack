## tokenizes: tokens

```
name[0,1] ++/--[2,4] name[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body[0]: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="x"
  body[1]: ExpressionStatement[2,6]
    expression: UpdateExpression[2,6] prefix operator="++"
      argument: Identifier[5,6] name="y"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
x;++y;
```
