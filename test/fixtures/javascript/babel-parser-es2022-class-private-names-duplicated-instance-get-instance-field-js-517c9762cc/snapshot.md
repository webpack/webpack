## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] privateId[16,18|17,18]="x" ([18,19] )[19,20] {[21,22] }[22,23] privateId[26,28|27,28]="x" =[29,30] num[31,32] ;[32,33] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ClassDeclaration[0,35]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,35]
      body[0]: MethodDefinition[12,23] kind="get"
        key: PrivateIdentifier[16,18] name="x"
        value: FunctionExpression[18,23]
          body: BlockStatement[21,23]
      body[1]: PropertyDefinition[26,33]
        key: PrivateIdentifier[26,28] name="x"
        value: Literal[31,32] value=0 raw="0"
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
throws: Identifier '#x' has already been declared (3:2)
```
