## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] name[3,4] ,[4,5] ...[5,8] name[8,9] )[9,10] =>[11,13] num[14,15] ;[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ArrowFunctionExpression[0,15] expression
      params[0]: Identifier[1,2] name="a"
      params[1]: Identifier[3,4] name="b"
      params[2]: RestElement[5,9]
        argument: Identifier[8,9] name="c"
      body: Literal[14,15] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
(a, b, ...c) => 0;
```

## prints {"mode":"minify"}: code

```
(a,b,...c)=>0;
```

## prints {"mode":"copy"}: code

```
(a,b,...c) => 0;

```
