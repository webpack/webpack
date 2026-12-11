## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] name[4,5] ,[5,6] )[7,8] =>[9,11] num[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: ArrowFunctionExpression[0,13] expression
      params[0]: Identifier[1,2] name="x"
      params[1]: Identifier[4,5] name="y"
      body: Literal[12,13] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(x, y) => 1;
```

## prints {"mode":"minify"}: code

```
(x,y)=>1;
```

## prints {"mode":"copy"}: code

```
(x, y, ) => 1;
```
