## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] num[6,7] ,[7,8] num[9,10] ,[10,11] ,[11,12] num[13,14] ,[14,15] ][16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,17]
        elements[0]: Literal[6,7] value=1 raw="1"
        elements[1]: Literal[9,10] value=2 raw="2"
        elements[2]: null
        elements[3]: Literal[13,14] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
x = [1, 2, , 3];
```

## prints {"mode":"minify"}: code

```
x=[1,2,,3];
```

## prints {"mode":"copy"}: code

```
x = [ 1, 2,, 3, ]
```
