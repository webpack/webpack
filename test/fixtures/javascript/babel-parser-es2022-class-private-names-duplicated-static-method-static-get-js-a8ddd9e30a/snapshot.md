## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] privateId[19,21|20,21]="x" ([21,22] )[22,23] {[24,25] }[25,26] name[29,35] name[36,39] privateId[40,42|41,42]="x" ([42,43] )[43,44] {[45,46] }[46,47] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ClassDeclaration[0,49]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,49]
      body[0]: MethodDefinition[12,26] static kind="method"
        key: PrivateIdentifier[19,21] name="x"
        value: FunctionExpression[21,26]
          body: BlockStatement[24,26]
      body[1]: MethodDefinition[29,47] static kind="get"
        key: PrivateIdentifier[40,42] name="x"
        value: FunctionExpression[42,47]
          body: BlockStatement[45,47]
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
