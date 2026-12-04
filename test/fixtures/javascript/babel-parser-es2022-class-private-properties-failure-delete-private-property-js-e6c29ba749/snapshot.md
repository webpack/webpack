## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[14,16|15,16]="x" ;[16,17] name[20,31] ([31,32] )[32,33] {[34,35] delete[40,46] this[47,51] .[51,52] privateId[52,54|53,54]="x" ;[54,55] }[58,59] }[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: ClassDeclaration[0,61]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,61]
      body[0]: PropertyDefinition[14,17]
        key: PrivateIdentifier[14,16] name="x"
      body[1]: MethodDefinition[20,59] kind="constructor"
        key: Identifier[20,31] name="constructor"
        value: FunctionExpression[31,59]
          body: BlockStatement[34,59]
            body: ExpressionStatement[40,55]
              expression: UnaryExpression[40,54] prefix operator="delete"
                argument: MemberExpression[47,54]
                  object: ThisExpression[47,51]
                  property: PrivateIdentifier[52,54] name="x"
```

## parses: errors

```
warning[40,46]:delete-private-field
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private fields can not be deleted (4:4)
```
