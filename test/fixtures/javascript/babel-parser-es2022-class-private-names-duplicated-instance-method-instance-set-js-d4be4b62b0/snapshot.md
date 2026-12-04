## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" ([14,15] )[15,16] {[17,18] }[18,19] name[22,25] privateId[26,28|27,28]="x" ([28,29] name[29,30] )[30,31] {[32,33] }[33,34] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ClassDeclaration[0,36]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,36]
      body[0]: MethodDefinition[12,19] kind="method"
        key: PrivateIdentifier[12,14] name="x"
        value: FunctionExpression[14,19]
          body: BlockStatement[17,19]
      body[1]: MethodDefinition[22,34] kind="set"
        key: PrivateIdentifier[26,28] name="x"
        value: FunctionExpression[28,34]
          params: Identifier[29,30] name="_"
          body: BlockStatement[32,34]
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
