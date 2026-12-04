## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="a" ([12,13] )[13,14] {[15,16] }[16,17] name[18,21] privateId[22,24|23,24]="a" ([24,25] )[25,26] {[27,28] }[28,29] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ClassDeclaration[0,31]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,31]
      body[0]: MethodDefinition[10,17] kind="method"
        key: PrivateIdentifier[10,12] name="a"
        value: FunctionExpression[12,17]
          body: BlockStatement[15,17]
      body[1]: MethodDefinition[18,29] kind="get"
        key: PrivateIdentifier[22,24] name="a"
        value: FunctionExpression[24,29]
          body: BlockStatement[27,29]
```

## parses: errors

```
warning[22,24]:private-name-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier '#a' has already been declared (1:22)
```
