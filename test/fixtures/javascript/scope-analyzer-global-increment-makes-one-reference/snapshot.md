## tokenizes: tokens

```
name[0,1] ++/--[1,3] ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: UpdateExpression[0,3] operator="++"
      argument: Identifier[0,1] name="b"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
b++;
```
