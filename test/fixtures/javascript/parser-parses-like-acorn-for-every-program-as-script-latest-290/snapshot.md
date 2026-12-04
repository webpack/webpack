## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="a" ;[12,13] name[14,15] ([15,16] )[16,17] {[18,19] delete[20,26] ([27,28] this[28,32] .[32,33] privateId[33,35|34,35]="a" )[35,36] }[37,38] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ClassDeclaration[0,40]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,40]
      body[0]: PropertyDefinition[10,13]
        key: PrivateIdentifier[10,12] name="a"
      body[1]: MethodDefinition[14,38] kind="method"
        key: Identifier[14,15] name="m"
        value: FunctionExpression[15,38]
          body: BlockStatement[18,38]
            body: ExpressionStatement[20,36]
              expression: UnaryExpression[20,36] prefix operator="delete"
                argument: MemberExpression[28,35]
                  object: ThisExpression[28,32]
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
