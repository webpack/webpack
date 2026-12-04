## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[14,16|15,16]="x" ;[16,17] name[20,31] ([31,32] )[32,33] {[34,35] delete[40,46] this[47,51] ?.[51,53] privateId[53,55|54,55]="x" ;[55,56] }[59,60] }[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: ClassDeclaration[0,62]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,62]
      body[0]: PropertyDefinition[14,17]
        key: PrivateIdentifier[14,16] name="x"
      body[1]: MethodDefinition[20,60] kind="constructor"
        key: Identifier[20,31] name="constructor"
        value: FunctionExpression[31,60]
          body: BlockStatement[34,60]
            body: ExpressionStatement[40,56]
              expression: UnaryExpression[40,55] prefix operator="delete"
                argument: ChainExpression[47,55]
                  expression: MemberExpression[47,55] optional
                    object: ThisExpression[47,51]
                    property: PrivateIdentifier[53,55] name="x"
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
