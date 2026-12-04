## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] privateId[23,25|24,25]="x" ([25,26] )[26,27] {[28,29] }[29,30] name[33,36] privateId[37,39|38,39]="x" ([39,40] )[40,41] {[42,43] }[43,44] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ClassDeclaration[0,46]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,46]
      body[0]: MethodDefinition[12,30] static kind="get"
        key: PrivateIdentifier[23,25] name="x"
        value: FunctionExpression[25,30]
          body: BlockStatement[28,30]
      body[1]: MethodDefinition[33,44] kind="get"
        key: PrivateIdentifier[37,39] name="x"
        value: FunctionExpression[39,44]
          body: BlockStatement[42,44]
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
throws: Identifier '#x' has already been declared (3:6)
```
