## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,13] name[14,18] ([18,19] name[19,20] ,[20,21] name[22,23] )[23,24] {[25,26] }[26,27] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ClassDeclaration[0,29]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,29]
      body: MethodDefinition[10,27] kind="set"
        key: Identifier[14,18] name="prop"
        value: FunctionExpression[18,27]
          params[0]: Identifier[19,20] name="x"
          params[1]: Identifier[22,23] name="y"
          body: BlockStatement[25,27]
```

## parses: errors

```
warning[18,19]:bad-setter-arity
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: setter should have exactly one param (1:18)
```
