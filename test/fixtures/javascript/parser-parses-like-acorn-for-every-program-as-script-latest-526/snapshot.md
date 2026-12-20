## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] name[4,5] ,[5,6] )[6,7] =>[8,10] num[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: ArrowFunctionExpression[0,12] expression
      params[0]: Identifier[1,2] name="a"
      params[1]: Identifier[4,5] name="b"
      body: Literal[11,12] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(a, b) => 1;
```

## prints {"mode":"minify"}: code

```
(a,b)=>1;
```

## prints {"mode":"copy"}: code

```
(a, b,) => 1;
```
