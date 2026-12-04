## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] privateId[23,25|24,25]="x" ([25,26] name[26,27] )[27,28] {[29,30] }[30,31] name[34,40] name[41,44] privateId[45,47|46,47]="x" ([47,48] name[48,49] )[49,50] {[51,52] }[52,53] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: ClassDeclaration[0,55]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,55]
      body[0]: MethodDefinition[12,31] static kind="set"
        key: PrivateIdentifier[23,25] name="x"
        value: FunctionExpression[25,31]
          params: Identifier[26,27] name="_"
          body: BlockStatement[29,31]
      body[1]: MethodDefinition[34,53] static kind="set"
        key: PrivateIdentifier[45,47] name="x"
        value: FunctionExpression[47,53]
          params: Identifier[48,49] name="_"
          body: BlockStatement[51,53]
```

## parses: errors

```
warning[45,47]:private-name-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier '#x' has already been declared (3:13)
```
