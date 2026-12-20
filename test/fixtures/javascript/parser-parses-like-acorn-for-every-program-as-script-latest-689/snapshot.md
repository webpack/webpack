## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] ([5,6] name[6,7] )[7,8] ,[8,9] name[10,11] ][11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,12]
        elements[0]: Identifier[6,7] name="a"
        elements[1]: Identifier[10,11] name="b"
```

## prints {"mode":"beautify"}: code

```
x = [a, b];
```

## prints {"mode":"minify"}: code

```
x=[a,b];
```

## prints {"mode":"copy"}: code

```
x = [(a), b];
```
