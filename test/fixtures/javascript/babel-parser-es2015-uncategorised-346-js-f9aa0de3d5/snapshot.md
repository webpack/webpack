## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,13] name[14,18] ([18,19] )[19,20] {[21,22] }[22,23] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ClassDeclaration[0,25]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,25]
      body: MethodDefinition[10,23] kind="set"
        key: Identifier[14,18] name="prop"
        value: FunctionExpression[18,23]
          body: BlockStatement[21,23]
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
