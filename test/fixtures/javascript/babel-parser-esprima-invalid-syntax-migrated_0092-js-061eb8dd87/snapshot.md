## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] name[4,5] )[5,6] =>[7,9] num[10,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: ArrowFunctionExpression[0,12] expression
      params[0]: Identifier[1,2] name="a"
      params[1]: Identifier[4,5] name="a"
      body: Literal[10,12] value=42 raw="42"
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
