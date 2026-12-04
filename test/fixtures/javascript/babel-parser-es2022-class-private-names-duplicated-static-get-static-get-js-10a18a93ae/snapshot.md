## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] privateId[23,25|24,25]="x" ([25,26] )[26,27] {[28,29] }[29,30] name[33,39] name[40,43] privateId[44,46|45,46]="x" ([46,47] )[47,48] {[49,50] }[50,51] }[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: ClassDeclaration[0,53]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,53]
      body[0]: MethodDefinition[12,30] static kind="get"
        key: PrivateIdentifier[23,25] name="x"
        value: FunctionExpression[25,30]
          body: BlockStatement[28,30]
      body[1]: MethodDefinition[33,51] static kind="get"
        key: PrivateIdentifier[44,46] name="x"
        value: FunctionExpression[46,51]
          body: BlockStatement[49,51]
```

## parses: errors

```
warning[44,46]:private-name-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier '#x' has already been declared (3:13)
```
