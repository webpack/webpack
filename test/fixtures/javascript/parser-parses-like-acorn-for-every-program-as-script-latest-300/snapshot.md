## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,13] privateId[14,16|15,16]="a" ([16,17] )[17,18] {[19,20] }[20,21] name[22,28] name[29,32] privateId[33,35|34,35]="a" ([35,36] name[36,37] )[37,38] {[39,40] }[40,41] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ClassDeclaration[0,43]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,43]
      body[0]: MethodDefinition[10,21] kind="get"
        key: PrivateIdentifier[14,16] name="a"
        value: FunctionExpression[16,21]
          body: BlockStatement[19,21]
      body[1]: MethodDefinition[22,41] static kind="set"
        key: PrivateIdentifier[33,35] name="a"
        value: FunctionExpression[35,41]
          params: Identifier[36,37] name="v"
          body: BlockStatement[39,41]
```

## parses: errors

```
warning[33,35]:private-name-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier '#a' has already been declared (1:33)
```
