## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" ([14,15] )[15,16] {[17,18] }[18,19] name[22,28] name[29,32] privateId[33,35|34,35]="x" ([35,36] name[36,37] )[37,38] {[39,40] }[40,41] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ClassDeclaration[0,43]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,43]
      body[0]: MethodDefinition[12,19] kind="method"
        key: PrivateIdentifier[12,14] name="x"
        value: FunctionExpression[14,19]
          body: BlockStatement[17,19]
      body[1]: MethodDefinition[22,41] static kind="set"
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
throws: Identifier '#x' has already been declared (3:13)
```
