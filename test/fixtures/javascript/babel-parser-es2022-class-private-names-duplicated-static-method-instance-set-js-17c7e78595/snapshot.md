## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] privateId[19,21|20,21]="x" ([21,22] )[22,23] {[24,25] }[25,26] name[29,32] privateId[33,35|34,35]="x" ([35,36] name[36,37] )[37,38] {[39,40] }[40,41] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ClassDeclaration[0,43]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,43]
      body[0]: MethodDefinition[12,26] static kind="method"
        key: PrivateIdentifier[19,21] name="x"
        value: FunctionExpression[21,26]
          body: BlockStatement[24,26]
      body[1]: MethodDefinition[29,41] kind="set"
        key: PrivateIdentifier[33,35] name="x"
        value: FunctionExpression[35,41]
          params: Identifier[36,37] name="_"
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
throws: Identifier '#x' has already been declared (3:6)
```
