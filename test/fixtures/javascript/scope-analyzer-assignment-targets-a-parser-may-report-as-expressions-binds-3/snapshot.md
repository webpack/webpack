## tokenizes: tokens

```
[[0,1] name[1,2] =[3,4] num[5,6] ][6,7] =[8,9] name[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: ArrayPattern[0,7]
        elements: AssignmentPattern[1,6]
          left: Identifier[1,2] name="a"
          right: Literal[5,6] value=1 raw="1"
      right: Identifier[10,11] name="b"
```

## prints {"mode":"beautify"}: code

```
[a = 1] = b;
```

## prints {"mode":"minify"}: code

```
[a=1]=b;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
free: a 1#1, a 1#1, b 10#1
```
