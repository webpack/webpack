## tokenizes: tokens

```
([0,1] [[1,2] name[2,3] ,[3,4] [[4,5] name[5,6] ][6,7] ,[7,8] ...[8,11] name[11,12] ][12,13] )[13,14] =>[14,16] num[16,17] ;[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: ArrowFunctionExpression[0,17] expression
      params: ArrayPattern[1,13]
        elements[0]: Identifier[2,3] name="a"
        elements[1]: ArrayPattern[4,7]
          elements: Identifier[5,6] name="b"
        elements[2]: RestElement[8,12]
          argument: Identifier[11,12] name="b"
      body: Literal[16,17] value=0 raw="0"
```

## parses: errors

```
warning[11,12]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:11)
```
