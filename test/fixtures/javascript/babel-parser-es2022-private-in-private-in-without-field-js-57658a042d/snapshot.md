## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,18] ([18,19] )[19,20] {[21,22] privateId[27,29|28,29]="x" in[30,32] {[33,34] }[34,35] ;[35,36] }[39,40] }[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ClassDeclaration[0,42]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,42]
      body: MethodDefinition[14,40] kind="method"
        key: Identifier[14,18] name="test"
        value: FunctionExpression[18,40]
          body: BlockStatement[21,40]
            body: ExpressionStatement[27,36]
              expression: BinaryExpression[27,35] operator="in"
                left: PrivateIdentifier[27,29] name="x"
                right: ObjectExpression[33,35]
```

## parses: errors

```
warning[27,29]:invalid-private-field-resolution
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private field '#x' must be declared in an enclosing class (3:4)
```
