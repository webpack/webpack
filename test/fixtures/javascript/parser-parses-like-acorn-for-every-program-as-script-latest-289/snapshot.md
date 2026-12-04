## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="a" ;[12,13] name[14,15] ([15,16] )[16,17] {[18,19] delete[20,26] this[27,31] ?.[31,33] privateId[33,35|34,35]="a" }[36,37] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ClassDeclaration[0,39]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,39]
      body[0]: PropertyDefinition[10,13]
        key: PrivateIdentifier[10,12] name="a"
      body[1]: MethodDefinition[14,37] kind="method"
        key: Identifier[14,15] name="m"
        value: FunctionExpression[15,37]
          body: BlockStatement[18,37]
            body: ExpressionStatement[20,35]
              expression: UnaryExpression[20,35] prefix operator="delete"
                argument: ChainExpression[27,35]
                  expression: MemberExpression[27,35] optional
                    object: ThisExpression[27,31]
                    property: PrivateIdentifier[33,35] name="a"
```

## parses: errors

```
warning[20,26]:delete-private-field
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private fields can not be deleted (1:20)
```
