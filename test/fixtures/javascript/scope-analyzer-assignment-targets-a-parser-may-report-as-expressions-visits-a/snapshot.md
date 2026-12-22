## tokenizes: tokens

```
[[0,1] name[1,2] ][2,3] =[4,5] name[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,7] operator="="
      left: ArrayPattern[0,3]
        elements: Identifier[1,2] name="a"
      right: Identifier[6,7] name="b"
```

## prints {"mode":"beautify"}: code

```
[a] = b;
```

## prints {"mode":"minify"}: code

```
[a]=b;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
free: a 1#1, b 6#1
```
