## tokenizes: tokens

```
name[0,3] </>/<=/>=[4,5] !/~[5,6] ++/--[6,8] name[9,10] if[11,13] ([14,15] name[15,16] )[16,17] {[18,19] }[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: BinaryExpression[0,10] operator="<"
      left: Identifier[0,3] name="let"
      right: UnaryExpression[5,10] prefix operator="!"
        argument: UpdateExpression[6,10] prefix operator="--"
          argument: Identifier[9,10] name="c"
  body[1]: IfStatement[11,20]
    test: Identifier[15,16] name="x"
    consequent: BlockStatement[18,20]
```

## parses: errors

```
warning[0,3]:unexpected-reserved-word
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
