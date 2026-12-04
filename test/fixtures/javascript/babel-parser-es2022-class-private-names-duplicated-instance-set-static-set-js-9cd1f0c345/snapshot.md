## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] privateId[16,18|17,18]="x" ([18,19] name[19,20] )[20,21] {[22,23] }[23,24] name[27,33] name[34,37] privateId[38,40|39,40]="x" ([40,41] name[41,42] )[42,43] {[44,45] }[45,46] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ClassDeclaration[0,48]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,48]
      body[0]: MethodDefinition[12,24] kind="set"
        key: PrivateIdentifier[16,18] name="x"
        value: FunctionExpression[18,24]
          params: Identifier[19,20] name="_"
          body: BlockStatement[22,24]
      body[1]: MethodDefinition[27,46] static kind="set"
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
throws: Identifier '#x' has already been declared (3:13)
```
