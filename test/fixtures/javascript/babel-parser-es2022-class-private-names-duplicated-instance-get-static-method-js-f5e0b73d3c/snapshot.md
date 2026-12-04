## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] privateId[16,18|17,18]="x" ([18,19] )[19,20] {[21,22] }[22,23] name[26,32] privateId[33,35|34,35]="x" ([35,36] )[36,37] {[38,39] }[39,40] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ClassDeclaration[0,42]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,42]
      body[0]: MethodDefinition[12,23] kind="get"
        key: PrivateIdentifier[16,18] name="x"
        value: FunctionExpression[18,23]
          body: BlockStatement[21,23]
      body[1]: MethodDefinition[26,40] static kind="method"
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
throws: Identifier '#x' has already been declared (3:9)
```
