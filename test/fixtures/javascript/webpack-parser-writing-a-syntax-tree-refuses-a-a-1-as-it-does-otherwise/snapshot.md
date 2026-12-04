## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] name[4,5] )[5,6] =>[7,9] num[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: ArrowFunctionExpression[0,11] expression
      params[0]: Identifier[1,2] name="a"
      params[1]: Identifier[4,5] name="a"
      body: Literal[10,11] value=1 raw="1"
```

## parses: errors

```
warning[4,5]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:4)
```
