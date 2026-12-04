## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,10] ([10,11] name[11,15] )[15,16] {[16,17] }[17,18] }[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ClassDeclaration[0,19]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,19]
      body: MethodDefinition[9,18] kind="method"
        key: Identifier[9,10] name="a"
        value: FunctionExpression[10,18]
          params: Identifier[11,15] name="enum"
          body: BlockStatement[16,18]
```

## parses: errors

```
warning[11,15]:unexpected-reserved-word warning[11,15]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:11)
```
