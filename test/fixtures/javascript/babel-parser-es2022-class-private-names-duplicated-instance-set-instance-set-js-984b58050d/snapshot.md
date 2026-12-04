## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] privateId[16,18|17,18]="x" ([18,19] name[19,20] )[20,21] {[22,23] }[23,24] name[27,30] privateId[31,33|32,33]="x" ([33,34] name[34,35] )[35,36] {[37,38] }[38,39] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ClassDeclaration[0,41]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,41]
      body[0]: MethodDefinition[12,24] kind="set"
        key: PrivateIdentifier[16,18] name="x"
        value: FunctionExpression[18,24]
          params: Identifier[19,20] name="_"
          body: BlockStatement[22,24]
      body[1]: MethodDefinition[27,39] kind="set"
        key: PrivateIdentifier[31,33] name="x"
        value: FunctionExpression[33,39]
          params: Identifier[34,35] name="_"
          body: BlockStatement[37,39]
```

## parses: errors

```
warning[31,33]:private-name-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier '#x' has already been declared (3:6)
```
