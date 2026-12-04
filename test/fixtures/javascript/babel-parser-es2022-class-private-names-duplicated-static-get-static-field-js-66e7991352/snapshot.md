## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] privateId[23,25|24,25]="x" ([25,26] )[26,27] {[28,29] }[29,30] name[33,39] privateId[40,42|41,42]="x" =[43,44] num[45,46] ;[46,47] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ClassDeclaration[0,49]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,49]
      body[0]: MethodDefinition[12,30] static kind="get"
        key: PrivateIdentifier[23,25] name="x"
        value: FunctionExpression[25,30]
          body: BlockStatement[28,30]
      body[1]: PropertyDefinition[33,47] static
        key: PrivateIdentifier[40,42] name="x"
        value: Literal[45,46] value=0 raw="0"
```

## parses: errors

```
warning[40,42]:private-name-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier '#x' has already been declared (3:9)
```
