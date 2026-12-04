## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" =[15,16] num[17,18] ;[18,19] privateId[22,24|23,24]="x" ([24,25] )[25,26] {[27,28] }[28,29] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ClassDeclaration[0,31]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,31]
      body[0]: PropertyDefinition[12,19]
        key: PrivateIdentifier[12,14] name="x"
        value: Literal[17,18] value=0 raw="0"
      body[1]: MethodDefinition[22,29] kind="method"
        key: PrivateIdentifier[22,24] name="x"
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
throws: Identifier '#x' has already been declared (3:2)
```
