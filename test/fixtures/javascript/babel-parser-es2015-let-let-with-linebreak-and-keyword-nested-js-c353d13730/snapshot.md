## tokenizes: tokens

```
{[0,1] name[4,7] if[10,12] ([13,14] name[14,15] )[15,16] {[17,18] }[18,19] }[20,21] function[22,30] name[31,32] ([32,33] )[33,34] {[35,36] name[39,42] return[45,51] ;[51,52] }[53,54] switch[55,61] ([62,63] name[63,64] )[64,65] {[66,67] case[70,74] num[75,76] :[76,77] name[82,85] delete[90,96] name[97,98] .[98,99] name[99,100] ;[100,101] }[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="script"
  body[0]: BlockStatement[0,21]
    body[0]: ExpressionStatement[4,7]
      expression: Identifier[4,7] name="let"
    body[1]: IfStatement[10,19]
      test: Identifier[14,15] name="x"
      consequent: BlockStatement[17,19]
  body[1]: FunctionDeclaration[22,54]
    id: Identifier[31,32] name="f"
    body: BlockStatement[35,54]
      body[0]: ExpressionStatement[39,42]
        expression: Identifier[39,42] name="let"
      body[1]: ReturnStatement[45,52]
  body[2]: SwitchStatement[55,103]
    discriminant: Identifier[63,64] name="a"
    cases: SwitchCase[70,101]
      test: Literal[75,76] value=1 raw="1"
      consequent[0]: ExpressionStatement[82,85]
        expression: Identifier[82,85] name="let"
      consequent[1]: ExpressionStatement[90,101]
        expression: UnaryExpression[90,100] prefix operator="delete"
          argument: MemberExpression[97,100]
            object: Identifier[97,98] name="x"
            property: Identifier[99,100] name="y"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (2:2)
```
