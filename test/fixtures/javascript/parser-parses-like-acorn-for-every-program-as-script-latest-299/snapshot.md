## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,13] privateId[14,16|15,16]="a" ([16,17] )[17,18] {[19,20] }[20,21] name[22,25] privateId[26,28|27,28]="a" ([28,29] )[29,30] {[31,32] }[32,33] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ClassDeclaration[0,35]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,35]
      body[0]: MethodDefinition[10,21] kind="get"
        key: PrivateIdentifier[14,16] name="a"
        value: FunctionExpression[16,21]
          body: BlockStatement[19,21]
      body[1]: MethodDefinition[22,33] kind="get"
        key: PrivateIdentifier[26,28] name="a"
        value: FunctionExpression[28,33]
          body: BlockStatement[31,33]
```

## parses: errors

```
warning[26,28]:private-name-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier '#a' has already been declared (1:26)
```
