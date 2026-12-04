## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] privateId[23,25|24,25]="x" ([25,26] )[26,27] {[28,29] }[29,30] privateId[33,35|34,35]="x" ([35,36] )[36,37] {[38,39] }[39,40] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ClassDeclaration[0,42]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,42]
      body[0]: MethodDefinition[12,30] static kind="get"
        key: PrivateIdentifier[23,25] name="x"
        value: FunctionExpression[25,30]
          body: BlockStatement[28,30]
      body[1]: MethodDefinition[33,40] kind="method"
        key: PrivateIdentifier[33,35] name="x"
        value: FunctionExpression[35,40]
          body: BlockStatement[38,40]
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
throws: Identifier '#x' has already been declared (3:2)
```
