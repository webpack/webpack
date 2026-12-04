## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] privateId[23,25|24,25]="x" ([25,26] name[26,27] )[27,28] {[29,30] }[30,31] name[34,40] privateId[41,43|42,43]="x" ([43,44] )[44,45] {[46,47] }[47,48] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ClassDeclaration[0,50]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,50]
      body[0]: MethodDefinition[12,31] static kind="set"
        key: PrivateIdentifier[23,25] name="x"
        value: FunctionExpression[25,31]
          params: Identifier[26,27] name="_"
          body: BlockStatement[29,31]
      body[1]: MethodDefinition[34,48] static kind="method"
        key: PrivateIdentifier[41,43] name="x"
        value: FunctionExpression[43,48]
          body: BlockStatement[46,48]
```

## parses: errors

```
warning[41,43]:private-name-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier '#x' has already been declared (3:9)
```
