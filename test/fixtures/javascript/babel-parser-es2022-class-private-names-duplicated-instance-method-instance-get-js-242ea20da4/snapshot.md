## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" ([14,15] )[15,16] {[17,18] }[18,19] name[22,25] privateId[26,28|27,28]="x" ([28,29] )[29,30] {[31,32] }[32,33] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ClassDeclaration[0,35]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,35]
      body[0]: MethodDefinition[12,19] kind="method"
        key: PrivateIdentifier[12,14] name="x"
        value: FunctionExpression[14,19]
          body: BlockStatement[17,19]
      body[1]: MethodDefinition[22,33] kind="get"
        key: PrivateIdentifier[26,28] name="x"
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
throws: Identifier '#x' has already been declared (3:6)
```
