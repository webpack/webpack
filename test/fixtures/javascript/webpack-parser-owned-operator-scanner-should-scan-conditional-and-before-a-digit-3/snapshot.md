## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] :[6,7] name[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: ConditionalExpression[0,9]
      test: Identifier[0,1] name="a"
      consequent: Identifier[4,5] name="b"
      alternate: Identifier[8,9] name="c"
```

## prints {"mode":"beautify"}: code

```
a ? b : c;
```

## prints {"mode":"minify"}: code

```
a?b:c;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
free: a 0#1, b 4#1, c 8#1
```
