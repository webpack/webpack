## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[16,19] ([19,20] name[20,21] ,[21,22] name[23,24] )[24,25] {[26,27] }[27,28] }[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ClassDeclaration[0,30]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,30]
      body: MethodDefinition[16,28] kind="method"
        key: Identifier[16,19] name="bar"
        value: FunctionExpression[19,28]
          params[0]: Identifier[20,21] name="a"
          params[1]: Identifier[23,24] name="a"
          body: BlockStatement[26,28]
```

## parses: errors

```
warning[23,24]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (2:11)
```
