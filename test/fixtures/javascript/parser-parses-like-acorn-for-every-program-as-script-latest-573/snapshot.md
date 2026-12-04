## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,13] name[14,15] ([15,16] name[16,17] )[17,18] {[19,20] }[20,21] }[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ClassDeclaration[0,23]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,23]
      body: MethodDefinition[10,21] kind="get"
        key: Identifier[14,15] name="a"
        value: FunctionExpression[15,21]
          params: Identifier[16,17] name="b"
          body: BlockStatement[19,21]
```

## parses: errors

```
warning[15,16]:bad-getter-arity
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: getter should have no params (1:15)
```
