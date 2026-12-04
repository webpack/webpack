## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] ...[3,6] [[6,7] name[7,8] ][8,9] )[9,10] =>[11,13] num[14,15] ;[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ArrowFunctionExpression[0,15] expression
      params[0]: Identifier[1,2] name="a"
      params[1]: RestElement[3,9]
        argument: ArrayPattern[6,9]
          elements: Identifier[7,8] name="a"
      body: Literal[14,15] value=0 raw="0"
```

## parses: errors

```
warning[7,8]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:7)
```
