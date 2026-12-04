## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] ([11,12] )[12,13] {[14,15] this[16,20] .[20,21] privateId[21,29|22,29]="missing" }[30,31] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ClassDeclaration[0,33]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,33]
      body: MethodDefinition[10,31] kind="method"
        key: Identifier[10,11] name="m"
        value: FunctionExpression[11,31]
          body: BlockStatement[14,31]
            body: ExpressionStatement[16,29]
              expression: MemberExpression[16,29]
                object: ThisExpression[16,20]
                property: PrivateIdentifier[21,29] name="missing"
```

## parses: errors

```
warning[21,29]:invalid-private-field-resolution
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private field '#missing' must be declared in an enclosing class (1:21)
```
