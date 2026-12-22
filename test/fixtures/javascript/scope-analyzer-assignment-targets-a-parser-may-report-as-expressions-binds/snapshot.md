## tokenizes: tokens

```
[[0,1] [[1,2] name[2,3] ][3,4] ][4,5] =[6,7] name[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: ArrayPattern[0,5]
        elements: ArrayPattern[1,4]
          elements: Identifier[2,3] name="a"
      right: Identifier[8,9] name="b"
```

## prints {"mode":"beautify"}: code

```
[[a]] = b;
```

## prints {"mode":"minify"}: code

```
[[a]]=b;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
free: a 2#1, b 8#1
```
