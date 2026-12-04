## tokenizes: tokens

```
export[0,6] function[7,15] name[16,20] ([20,21] )[21,22] {[23,24] }[24,25] ;[25,26] export[27,33] const[34,39] {[40,41] name[42,43] :[43,44] [[45,46] {[46,47] name[48,52] :[52,53] name[54,57] }[58,59] ][59,60] ,[60,61] name[62,63] ,[63,64] name[65,66] :[66,67] {[68,69] name[70,74] :[74,75] [[76,77] {[77,78] name[79,83] :[83,84] name[85,89] }[90,91] ][91,92] }[93,94] }[95,96] =[97,98] name[99,102] ;[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body[0]: ExportNamedDeclaration[0,25]
    declaration: FunctionDeclaration[7,25]
      id: Identifier[16,20] name="foo4"
      body: BlockStatement[23,25]
  body[1]: EmptyStatement[25,26]
  body[2]: ExportNamedDeclaration[27,103]
    declaration: VariableDeclaration[34,103] kind="const"
      declarations: VariableDeclarator[40,102]
        id: ObjectPattern[40,96]
          properties[0]: Property[42,60] kind="init"
            key: Identifier[42,43] name="a"
            value: ArrayPattern[45,60]
              elements: ObjectPattern[46,59]
                properties: Property[48,57] kind="init"
                  key: Identifier[48,52] name="foo4"
                  value: Identifier[54,57] name="foo"
          properties[1]: Property[62,63] shorthand kind="init"
            key: Identifier[62,63] name="b"
            value: Identifier[62,63] name="b"
          properties[2]: Property[65,94] kind="init"
            key: Identifier[65,66] name="c"
            value: ObjectPattern[68,94]
              properties: Property[70,92] kind="init"
                key: Identifier[70,74] name="foo2"
                value: ArrayPattern[76,92]
                  elements: ObjectPattern[77,91]
                    properties: Property[79,89] kind="init"
                      key: Identifier[79,83] name="foo3"
                      value: Identifier[85,89] name="foo4"
        init: Identifier[99,102] name="bar"
```

## parses: errors

```
warning[85,89]:var-redeclaration warning[85,89]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo4' has already been declared (2:58)
```
