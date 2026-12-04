## tokenizes: tokens

```
([0,1] {[1,2] name[7,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] }[18,19] }[20,21] )[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: ObjectExpression[1,21]
      properties: Property[7,19] method kind="init"
        key: Identifier[7,10] name="bar"
        value: FunctionExpression[10,19]
          params[0]: Identifier[11,12] name="a"
          params[1]: Identifier[14,15] name="a"
          body: BlockStatement[17,19]
```

## parses: errors

```
warning[14,15]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (2:11)
```
