## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] ([16,17] class[17,22] name[23,27] {[28,29] }[29,30] )[30,31] {[32,33] name[36,37] ([37,38] )[38,39] {[40,41] class[46,51] name[52,61] {[62,63] }[63,64] }[67,68] }[69,70] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: ClassDeclaration[0,70]
    id: Identifier[6,7] name="C"
    superClass: ClassExpression[17,30]
      id: Identifier[23,27] name="eval"
      body: ClassBody[28,30]
    body: ClassBody[32,70]
      body: MethodDefinition[36,68] kind="method"
        key: Identifier[36,37] name="m"
        value: FunctionExpression[37,68]
          body: BlockStatement[40,68]
            body: ClassDeclaration[46,64]
              id: Identifier[52,61] name="arguments"
              body: ClassBody[62,64]
```

## parses: errors

```
warning[52,61]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding arguments in strict mode (3:10)
```
