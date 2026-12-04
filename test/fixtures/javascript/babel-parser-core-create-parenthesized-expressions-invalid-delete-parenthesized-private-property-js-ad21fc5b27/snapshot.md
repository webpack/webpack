## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" ;[14,15] name[18,19] ([19,20] )[20,21] {[22,23] delete[28,34] ([35,36] this[36,40] .[40,41] privateId[41,43|42,43]="x" )[43,44] ;[44,45] delete[50,56] ([57,58] ([58,59] this[59,63] .[63,64] privateId[64,66|65,66]="x" )[66,67] )[67,68] ;[68,69] delete[74,80] ([81,82] name[82,83] ?.[83,85] privateId[85,87|86,87]="x" )[87,88] ;[88,89] }[92,93] }[94,95] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body: ClassDeclaration[0,95]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,95]
      body[0]: PropertyDefinition[12,15]
        key: PrivateIdentifier[12,14] name="x"
      body[1]: MethodDefinition[18,93] kind="method"
        key: Identifier[18,19] name="m"
        value: FunctionExpression[19,93]
          body: BlockStatement[22,93]
            body[0]: ExpressionStatement[28,45]
              expression: UnaryExpression[28,44] prefix operator="delete"
                argument: MemberExpression[36,43]
                  object: ThisExpression[36,40]
                  property: PrivateIdentifier[41,43] name="x"
            body[1]: ExpressionStatement[50,69]
              expression: UnaryExpression[50,68] prefix operator="delete"
                argument: MemberExpression[59,66]
                  object: ThisExpression[59,63]
                  property: PrivateIdentifier[64,66] name="x"
            body[2]: ExpressionStatement[74,89]
              expression: UnaryExpression[74,88] prefix operator="delete"
                argument: ChainExpression[82,87]
                  expression: MemberExpression[82,87] optional
                    object: Identifier[82,83] name="a"
                    property: PrivateIdentifier[85,87] name="x"
```

## parses: errors

```
warning[28,34]:delete-private-field warning[50,56]:delete-private-field warning[74,80]:delete-private-field
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private fields can not be deleted (4:4)
```
