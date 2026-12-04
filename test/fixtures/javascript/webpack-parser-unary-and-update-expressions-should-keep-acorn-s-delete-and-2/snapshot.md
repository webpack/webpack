## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="p" ;[12,13] name[14,15] ([15,16] )[16,17] {[17,18] delete[19,25] this[26,30] .[30,31] privateId[31,33|32,33]="p" ;[33,34] }[35,36] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ClassDeclaration[0,38]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,38]
      body[0]: PropertyDefinition[10,13]
        key: PrivateIdentifier[10,12] name="p"
      body[1]: MethodDefinition[14,36] kind="method"
        key: Identifier[14,15] name="m"
        value: FunctionExpression[15,36]
          body: BlockStatement[17,36]
            body: ExpressionStatement[19,34]
              expression: UnaryExpression[19,33] prefix operator="delete"
                argument: MemberExpression[26,33]
                  object: ThisExpression[26,30]
                  property: PrivateIdentifier[31,33] name="p"
```

## parses: errors

```
warning[19,25]:delete-private-field
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private fields can not be deleted (1:19)
```
