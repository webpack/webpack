## tokenizes: tokens

```
name[0,1] _=[2,5] num[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,7] operator="**="
      left: Identifier[0,1] name="a"
      right: Literal[6,7] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
a **= 2;
```

## prints {"mode":"minify"}: code

```
a**=2;
```
