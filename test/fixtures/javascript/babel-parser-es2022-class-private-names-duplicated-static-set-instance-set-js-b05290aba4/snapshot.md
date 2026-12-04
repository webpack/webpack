## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] privateId[23,25|24,25]="x" ([25,26] name[26,27] )[27,28] {[29,30] }[30,31] name[34,37] privateId[38,40|39,40]="x" ([40,41] name[41,42] )[42,43] {[44,45] }[45,46] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ClassDeclaration[0,48]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,48]
      body[0]: MethodDefinition[12,31] static kind="set"
        key: PrivateIdentifier[23,25] name="x"
        value: FunctionExpression[25,31]
          params: Identifier[26,27] name="_"
          body: BlockStatement[29,31]
      body[1]: MethodDefinition[34,46] kind="set"
        key: PrivateIdentifier[38,40] name="x"
        value: FunctionExpression[40,46]
          params: Identifier[41,42] name="_"
          body: BlockStatement[44,46]
```

## parses: errors

```
warning[38,40]:private-name-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier '#x' has already been declared (3:6)
```
