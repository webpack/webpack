## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] name[5,6] ,[6,7] name[8,9] ,[9,10] name[11,12] )[12,13] =>[14,16] num[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,18] operator="="
      left: Identifier[0,1] name="x"
      right: ArrowFunctionExpression[4,18] expression
        params[0]: Identifier[5,6] name="a"
        params[1]: Identifier[8,9] name="b"
        params[2]: Identifier[11,12] name="c"
        body: Literal[17,18] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = (a, b, c) => 1;
```

## prints {"mode":"minify"}: code

```
x=(a,b,c)=>1;
```
