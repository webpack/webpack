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

## prints {"mode":"beautify"}: code

```
b++;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
free: b 0#1
```
