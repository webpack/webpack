## tokenizes: tokens

```
name[0,5] ([6,7] ...[7,10] name[10,11] ,[11,12] )[12,13] =>[14,16] {[17,18] }[18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: ArrowFunctionExpression[0,19] async
      params: RestElement[7,11]
        argument: Identifier[10,11] name="a"
      body: BlockStatement[17,19]
```

## parses: errors

```
warning[11,12]:rest-trailing-comma
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:11)
```
