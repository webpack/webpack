## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] privateId[19,21|20,21]="x" ([21,22] )[22,23] {[24,25] }[25,26] name[29,35] name[36,39] privateId[40,42|41,42]="x" ([42,43] name[43,44] )[44,45] {[46,47] }[47,48] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ClassDeclaration[0,50]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,50]
      body[0]: MethodDefinition[12,26] static kind="method"
        key: PrivateIdentifier[19,21] name="x"
        value: FunctionExpression[21,26]
          body: BlockStatement[24,26]
      body[1]: MethodDefinition[29,48] static kind="set"
        key: PrivateIdentifier[40,42] name="x"
        value: FunctionExpression[42,48]
          params: Identifier[43,44] name="_"
          body: BlockStatement[46,48]
```

## parses: errors

```
warning[40,42]:private-name-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier '#x' has already been declared (3:13)
```
