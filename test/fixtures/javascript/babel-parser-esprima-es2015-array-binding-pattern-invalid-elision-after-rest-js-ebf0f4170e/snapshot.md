## tokenizes: tokens

```
([0,1] [[1,2] name[2,3] ,[3,4] ...[4,7] name[7,8] ,[8,9] ][9,10] )[10,11] =>[11,13] num[13,14] ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: ArrowFunctionExpression[0,14] expression
      params: ArrayPattern[1,10]
        elements[0]: Identifier[2,3] name="a"
        elements[1]: RestElement[4,8]
          argument: Identifier[7,8] name="b"
      body: Literal[13,14] value=0 raw="0"
```

## parses: errors

```
warning[8,9]:rest-trailing-comma
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:8)
```
