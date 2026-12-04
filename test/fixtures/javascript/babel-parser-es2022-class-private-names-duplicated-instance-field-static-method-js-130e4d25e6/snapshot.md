## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" =[15,16] num[17,18] ;[18,19] name[22,28] privateId[29,31|30,31]="x" ([31,32] )[32,33] {[34,35] }[35,36] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ClassDeclaration[0,38]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,38]
      body[0]: PropertyDefinition[12,19]
        key: PrivateIdentifier[12,14] name="x"
        value: Literal[17,18] value=0 raw="0"
      body[1]: MethodDefinition[22,36] static kind="method"
        key: PrivateIdentifier[29,31] name="x"
        value: FunctionExpression[31,36]
          body: BlockStatement[34,36]
```

## parses: errors

```
warning[29,31]:private-name-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier '#x' has already been declared (3:9)
```
