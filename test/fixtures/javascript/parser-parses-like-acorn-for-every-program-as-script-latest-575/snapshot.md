## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,13] name[14,15] ([15,16] ...[16,19] name[19,20] )[20,21] {[22,23] }[23,24] }[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ClassDeclaration[0,26]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,26]
      body: MethodDefinition[10,24] kind="set"
        key: Identifier[14,15] name="a"
        value: FunctionExpression[15,24]
          params: RestElement[16,20]
            argument: Identifier[19,20] name="b"
          body: BlockStatement[22,24]
```

## parses: errors

```
warning[16,19]:bad-setter-rest-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Setter cannot use rest params (1:16)
```
