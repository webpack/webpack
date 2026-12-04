## tokenizes: tokens

```
([0,1] name[1,6] ,[6,7] name[8,13] )[13,14] =>[15,17] name[18,23] ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: ArrowFunctionExpression[0,23] expression
      params[0]: Identifier[1,6] name="first"
      params[1]: Identifier[8,13] name="first"
      body: Identifier[18,23] name="first"
```

## parses: errors

```
warning[8,13]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:8)
```
