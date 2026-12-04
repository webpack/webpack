## tokenizes: tokens

```
export[0,6] const[7,12] name[13,16] =[17,18] num[19,20] ;[20,21] export[22,28] const[29,34] [[35,36] name[36,39] ,[39,40] [[41,42] {[42,43] name[44,47] ,[47,48] ...[49,52] name[52,55] }[56,57] ][57,58] ][58,59] =[60,61] name[62,65] ;[65,66] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: ExportNamedDeclaration[0,21]
    declaration: VariableDeclaration[7,21] kind="const"
      declarations: VariableDeclarator[13,20]
        id: Identifier[13,16] name="foo"
        init: Literal[19,20] value=1 raw="1"
  body[1]: ExportNamedDeclaration[22,66]
    declaration: VariableDeclaration[29,66] kind="const"
      declarations: VariableDeclarator[35,65]
        id: ArrayPattern[35,59]
          elements[0]: Identifier[36,39] name="bar"
          elements[1]: ArrayPattern[41,58]
            elements: ObjectPattern[42,57]
              properties[0]: Property[44,47] shorthand kind="init"
                key: Identifier[44,47] name="baz"
                value: Identifier[44,47] name="baz"
              properties[1]: RestElement[49,55]
                argument: Identifier[52,55] name="foo"
        init: Identifier[62,65] name="qux"
```

## parses: errors

```
warning[52,55]:var-redeclaration warning[52,55]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:30)
```
