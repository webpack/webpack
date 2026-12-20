## tokenizes: tokens

```
[[0,1] name[1,2] ][2,3] =[4,5] num[6,7] ;[7,8] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,7] operator="="
      left: ArrayPattern[0,3]
        elements: Identifier[1,2] name="a"
      right: Literal[6,7] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
[a] = 0;
```

## prints {"mode":"minify"}: code

```
[a]=0;
```

## prints {"mode":"copy"}: code

```
[a] = 0;

```
