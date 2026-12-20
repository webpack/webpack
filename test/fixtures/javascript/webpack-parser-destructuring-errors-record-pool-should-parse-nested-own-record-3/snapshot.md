## tokenizes: tokens

```
name[0,1] =[2,3] name[4,9] ([10,11] name[11,12] =[13,14] num[15,16] )[16,17] =>[18,20] name[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: Identifier[0,1] name="r"
      right: ArrowFunctionExpression[4,22] expression async
        params: AssignmentPattern[11,16]
          left: Identifier[11,12] name="q"
          right: Literal[15,16] value=1 raw="1"
        body: Identifier[21,22] name="q"
```

## prints {"mode":"beautify"}: code

```
r = async (q = 1) => q;
```

## prints {"mode":"minify"}: code

```
r=async(q=1)=>q;
```
