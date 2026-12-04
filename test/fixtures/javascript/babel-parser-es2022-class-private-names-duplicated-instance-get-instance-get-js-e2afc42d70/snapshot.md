## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] privateId[16,18|17,18]="x" ([18,19] )[19,20] {[21,22] }[22,23] name[26,29] privateId[30,32|31,32]="x" ([32,33] )[33,34] {[35,36] }[36,37] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ClassDeclaration[0,39]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,39]
      body[0]: MethodDefinition[12,23] kind="get"
        key: PrivateIdentifier[16,18] name="x"
        value: FunctionExpression[18,23]
          body: BlockStatement[21,23]
      body[1]: MethodDefinition[26,37] kind="get"
        key: PrivateIdentifier[30,32] name="x"
        value: FunctionExpression[32,37]
          body: BlockStatement[35,37]
```

## parses: errors

```
warning[30,32]:private-name-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier '#x' has already been declared (3:6)
```
