## tokenizes: tokens

```
([0,1] name[1,2] =[2,3] num[3,4] )[4,5] =>[6,8] name[9,10] *[11,12] name[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: ArrowFunctionExpression[0,14] expression
      params: AssignmentPattern[1,4]
        left: Identifier[1,2] name="x"
        right: Literal[3,4] value=1 raw="1"
      body: BinaryExpression[9,14] operator="*"
        left: Identifier[9,10] name="x"
        right: Identifier[13,14] name="x"
```

## prints {"mode":"beautify"}: code

```
(x = 1) => x * x;
```

## prints {"mode":"minify"}: code

```
(x=1)=>x*x;
```

## prints {"mode":"copy"}: code

```
(x=1) => x * x

```
