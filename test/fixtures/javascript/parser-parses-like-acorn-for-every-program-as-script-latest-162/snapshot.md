## tokenizes: tokens

```
([0,1] {[1,2] ...[2,5] name[5,6] ,[6,7] }[7,8] )[8,9] =>[10,12] num[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: ArrowFunctionExpression[0,14] expression
      params: ObjectPattern[1,8]
        properties: RestElement[2,6]
          argument: Identifier[5,6] name="a"
      body: Literal[13,14] value=1 raw="1"
```

## parses: errors

```
warning[6,7]:rest-trailing-comma
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:6)
```
