## tokenizes: tokens

```
export[0,6] function[7,15] name[16,20] ([20,21] )[21,22] {[23,24] }[24,25] ;[25,26] export[27,33] const[34,39] {[40,41] name[42,43] :[43,44] [[45,46] {[46,47] name[48,51] }[52,53] ][53,54] ,[54,55] name[56,57] :[57,58] {[59,60] name[61,65] :[65,66] [[67,68] {[68,69] name[70,74] :[74,75] name[76,80] }[81,82] ][82,83] }[84,85] }[86,87] =[88,89] name[90,93] ;[93,94] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body[0]: ExportNamedDeclaration[0,25]
    declaration: FunctionDeclaration[7,25]
      id: Identifier[16,20] name="foo4"
      body: BlockStatement[23,25]
  body[1]: EmptyStatement[25,26]
  body[2]: ExportNamedDeclaration[27,94]
    declaration: VariableDeclaration[34,94] kind="const"
      declarations: VariableDeclarator[40,93]
        id: ObjectPattern[40,87]
          properties[0]: Property[42,54] kind="init"
            key: Identifier[42,43] name="a"
            value: ArrayPattern[45,54]
              elements: ObjectPattern[46,53]
                properties: Property[48,51] shorthand kind="init"
                  key: Identifier[48,51] name="foo"
                  value: Identifier[48,51] name="foo"
          properties[1]: Property[56,85] kind="init"
            key: Identifier[56,57] name="b"
            value: ObjectPattern[59,85]
              properties: Property[61,83] kind="init"
                key: Identifier[61,65] name="foo2"
                value: ArrayPattern[67,83]
                  elements: ObjectPattern[68,82]
                    properties: Property[70,80] kind="init"
                      key: Identifier[70,74] name="foo3"
                      value: Identifier[76,80] name="foo4"
        init: Identifier[90,93] name="bar"
```

## parses: errors

```
warning[76,80]:var-redeclaration warning[76,80]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo4' has already been declared (2:49)
```
