## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] ++/--[3,5] ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: UpdateExpression[0,5] operator="++"
      argument: MemberExpression[0,3]
        object: Identifier[0,1] name="a"
        property: Identifier[2,3] name="b"
```

## prints {"mode":"beautify"}: code

```
a.b++;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
free: a 0#1
```
