## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] ([11,12] )[12,13] {[14,15] privateId[16,18|17,18]="a" in[19,21] this[22,26] }[27,28] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ClassDeclaration[0,30]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,30]
      body: MethodDefinition[10,28] kind="method"
        key: Identifier[10,11] name="m"
        value: FunctionExpression[11,28]
          body: BlockStatement[14,28]
            body: ExpressionStatement[16,26]
              expression: BinaryExpression[16,26] operator="in"
                left: PrivateIdentifier[16,18] name="a"
                right: ThisExpression[22,26]
```

## parses: errors

```
warning[16,18]:invalid-private-field-resolution
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private field '#a' must be declared in an enclosing class (1:16)
```
