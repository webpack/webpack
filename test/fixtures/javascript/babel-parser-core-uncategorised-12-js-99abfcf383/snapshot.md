## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] num[6,7] ,[7,8] num[9,10] ,[10,11] num[12,13] ,[13,14] ][15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,16]
        elements[0]: Literal[6,7] value=1 raw="1"
        elements[1]: Literal[9,10] value=2 raw="2"
        elements[2]: Literal[12,13] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
x = [1, 2, 3];
```

## prints {"mode":"minify"}: code

```
x=[1,2,3];
```

## prints {"mode":"copy"}: code

```
x = [ 1, 2, 3, ]
```
