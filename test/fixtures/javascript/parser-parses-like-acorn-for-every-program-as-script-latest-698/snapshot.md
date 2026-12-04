## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,31] ([31,32] )[32,33] {[34,35] new[36,39] super[40,45] ([45,46] )[46,47] ;[47,48] }[49,50] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ClassDeclaration[0,52]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,52]
      body: MethodDefinition[20,50] kind="constructor"
        key: Identifier[20,31] name="constructor"
        value: FunctionExpression[31,50]
          body: BlockStatement[34,50]
            body: ExpressionStatement[36,48]
              expression: NewExpression[36,47]
                callee: Super[40,45]
```

## parses: errors

```
warning[40,45]:unsupported-super
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid use of 'super' (1:40)
```
