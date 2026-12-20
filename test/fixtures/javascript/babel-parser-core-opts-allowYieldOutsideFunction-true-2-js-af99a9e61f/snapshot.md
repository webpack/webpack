## tokenizes: tokens

```
name[0,5] function[6,14] name[15,17] ([17,18] )[18,19] {[20,21] name[24,29] +/-[30,31] num[32,33] ;[33,34] comment[35,73|37,73|35,37]// name[76,81] +/-[82,83] num[84,85] ;[85,86] comment[87,111|89,111|87,89]// }[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="script"
  body: FunctionDeclaration[0,113] async
    id: Identifier[15,17] name="fn"
    body: BlockStatement[20,113]
      body[0]: ExpressionStatement[24,34]
        expression: BinaryExpression[24,33] operator="+"
          left: Identifier[24,29] name="yield"
          right: Literal[32,33] value=1 raw="1"
      body[1]: ExpressionStatement[76,86]
        expression: AwaitExpression[76,85]
          argument: UnaryExpression[82,85] prefix operator="+"
            argument: Literal[84,85] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (2:2)
```
