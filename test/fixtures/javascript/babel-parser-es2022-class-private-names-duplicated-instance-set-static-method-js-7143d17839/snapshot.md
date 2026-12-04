## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] privateId[16,18|17,18]="x" ([18,19] name[19,20] )[20,21] {[22,23] }[23,24] name[27,33] privateId[34,36|35,36]="x" ([36,37] )[37,38] {[39,40] }[40,41] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ClassDeclaration[0,43]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,43]
      body[0]: MethodDefinition[12,24] kind="set"
        key: PrivateIdentifier[16,18] name="x"
        value: FunctionExpression[18,24]
          params: Identifier[19,20] name="_"
          body: BlockStatement[22,24]
      body[1]: MethodDefinition[27,41] static kind="method"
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
throws: Identifier '#x' has already been declared (3:9)
```
