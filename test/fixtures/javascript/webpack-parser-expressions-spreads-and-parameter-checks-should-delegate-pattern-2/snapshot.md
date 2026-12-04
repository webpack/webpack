## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] {[4,5] name[6,7] }[8,9] )[9,10] =>[11,13] name[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ArrowFunctionExpression[0,15] expression
      params[0]: Identifier[1,2] name="a"
      params[1]: ObjectPattern[4,9]
        properties: Property[6,7] shorthand kind="init"
          key: Identifier[6,7] name="a"
          value: Identifier[6,7] name="a"
      body: Identifier[14,15] name="a"
```

## parses: errors

```
warning[6,7]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:6)
```
