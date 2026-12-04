## tokenizes: tokens

```
name[0,1] ?[2,3] ([4,5] {[5,6] name[7,8] ,[8,9] name[10,11] }[12,13] )[13,14] =>[15,17] {[18,19] }[19,20] :[21,22] name[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: ConditionalExpression[0,24]
      test: Identifier[0,1] name="a"
      consequent: ArrowFunctionExpression[4,20]
        params: ObjectPattern[5,13]
          properties[0]: Property[7,8] shorthand kind="init"
            key: Identifier[7,8] name="b"
            value: Identifier[7,8] name="b"
          properties[1]: Property[10,11] shorthand kind="init"
            key: Identifier[10,11] name="b"
            value: Identifier[10,11] name="b"
        body: BlockStatement[18,20]
      alternate: Identifier[23,24] name="c"
```

## parses: errors

```
warning[10,11]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:10)
```
