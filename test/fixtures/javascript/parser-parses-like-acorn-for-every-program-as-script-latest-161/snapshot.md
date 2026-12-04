## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] )[3,4] =>[5,7] num[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: ArrowFunctionExpression[0,9] expression
      params: Identifier[1,2] name="a"
      body: Literal[8,9] value=1 raw="1"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a=>1;
```
