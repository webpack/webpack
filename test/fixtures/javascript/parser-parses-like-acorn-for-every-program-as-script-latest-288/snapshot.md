## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="a" ;[12,13] name[14,15] ([15,16] )[16,17] {[18,19] delete[20,26] this[27,31] .[31,32] privateId[32,34|33,34]="a" }[35,36] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ClassDeclaration[0,38]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,38]
      body[0]: PropertyDefinition[10,13]
        key: PrivateIdentifier[10,12] name="a"
      body[1]: MethodDefinition[14,36] kind="method"
        key: Identifier[14,15] name="m"
        value: FunctionExpression[15,36]
          body: BlockStatement[18,36]
            body: ExpressionStatement[20,34]
              expression: UnaryExpression[20,34] prefix operator="delete"
                argument: MemberExpression[27,34]
                  object: ThisExpression[27,31]
                  property: PrivateIdentifier[32,34] name="a"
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
