## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] privateId[23,25|24,25]="x" ([25,26] name[26,27] )[27,28] {[29,30] }[30,31] privateId[34,36|35,36]="x" ([36,37] )[37,38] {[39,40] }[40,41] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ClassDeclaration[0,43]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,43]
      body[0]: MethodDefinition[12,31] static kind="set"
        key: PrivateIdentifier[23,25] name="x"
        value: FunctionExpression[25,31]
          params: Identifier[26,27] name="_"
          body: BlockStatement[29,31]
      body[1]: MethodDefinition[34,41] kind="method"
        key: PrivateIdentifier[34,36] name="x"
        value: FunctionExpression[36,41]
          body: BlockStatement[39,41]
```

## parses: errors

```
warning[34,36]:private-name-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier '#x' has already been declared (3:2)
```
