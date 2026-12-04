## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] name[16,20] ([21,22] name[22,25] )[25,26] {[27,28] }[28,29] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ClassDeclaration[0,31]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,31]
      body: MethodDefinition[12,29] kind="get"
        key: Identifier[16,20] name="prop"
        value: FunctionExpression[21,29]
          params: Identifier[22,25] name="arg"
          body: BlockStatement[27,29]
```

## parses: errors

```
warning[21,22]:bad-getter-arity
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: getter should have no params (2:11)
```
