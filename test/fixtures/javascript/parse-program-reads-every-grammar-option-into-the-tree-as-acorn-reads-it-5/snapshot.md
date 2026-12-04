## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] ([11,12] )[12,13] {[14,15] this[16,20] .[20,21] privateId[21,23|22,23]="x" }[24,25] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ClassDeclaration[0,27]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,27]
      body: MethodDefinition[10,25] kind="method"
        key: Identifier[10,11] name="m"
        value: FunctionExpression[11,25]
          body: BlockStatement[14,25]
            body: ExpressionStatement[16,23]
              expression: MemberExpression[16,23]
                object: ThisExpression[16,20]
                property: PrivateIdentifier[21,23] name="x"
```

## parses: errors

```
warning[21,23]:invalid-private-field-resolution
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private field '#x' must be declared in an enclosing class (1:21)
```
