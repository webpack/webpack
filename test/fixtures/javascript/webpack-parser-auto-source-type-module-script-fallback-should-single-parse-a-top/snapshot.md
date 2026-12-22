## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,26] name[27,28] ;[28,29] }[30,31] if[32,34] ([35,36] !/~[36,37] name[37,38] )[38,39] return[40,46] ;[46,47] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
error[40,46]:illegal-return
```

## prints {"mode":"beautify"}: code

```
throws: 'return' outside of function (2:8)
```

## parses {"options":{"sourceType":"auto"}}: tree

```
Program[0,47] sourceType="script"
  body[0]: FunctionDeclaration[0,31] async
    id: Identifier[15,16] name="g"
    body: BlockStatement[19,31]
      body: ExpressionStatement[21,29]
        expression: AwaitExpression[21,28]
          argument: Identifier[27,28] name="x"
  body[1]: IfStatement[32,47]
    test: UnaryExpression[36,38] prefix operator="!"
      argument: Identifier[37,38] name="y"
    consequent: ReturnStatement[40,47]
```
