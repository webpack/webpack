## tokenizes: tokens

```
name[0,1] +/-[1,2] name[3,4] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: BinaryExpression[0,4] operator="+"
      left: Identifier[0,1] name="゛"
      right: Identifier[3,4] name="゜"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
゛+゜;
```
