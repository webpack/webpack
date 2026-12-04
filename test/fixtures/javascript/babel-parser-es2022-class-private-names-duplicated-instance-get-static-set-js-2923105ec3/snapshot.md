## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] privateId[16,18|17,18]="x" ([18,19] )[19,20] {[21,22] }[22,23] name[26,32] name[33,36] privateId[37,39|38,39]="x" ([39,40] name[40,41] )[41,42] {[43,44] }[44,45] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ClassDeclaration[0,47]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,47]
      body[0]: MethodDefinition[12,23] kind="get"
        key: PrivateIdentifier[16,18] name="x"
        value: FunctionExpression[18,23]
          body: BlockStatement[21,23]
      body[1]: MethodDefinition[26,45] static kind="set"
        key: PrivateIdentifier[37,39] name="x"
        value: FunctionExpression[39,45]
          params: Identifier[40,41] name="_"
          body: BlockStatement[43,45]
```

## parses: errors

```
warning[37,39]:private-name-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier '#x' has already been declared (3:13)
```
