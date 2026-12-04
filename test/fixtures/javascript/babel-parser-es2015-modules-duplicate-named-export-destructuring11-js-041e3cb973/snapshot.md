## tokenizes: tokens

```
export[0,6] function[7,15] name[16,20] ([20,21] )[21,22] {[23,24] }[24,25] ;[25,26] export[27,33] const[34,39] [[40,41] {[41,42] name[43,44] :[44,45] [[46,47] {[47,48] name[49,52] }[53,54] ][54,55] ,[55,56] name[57,58] :[58,59] {[60,61] name[62,66] :[66,67] [[68,69] {[69,70] name[71,75] :[75,76] name[77,81] }[82,83] ][83,84] }[85,86] }[87,88] ][88,89] =[90,91] name[92,95] ;[95,96] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body[0]: ExportNamedDeclaration[0,25]
    declaration: FunctionDeclaration[7,25]
      id: Identifier[16,20] name="foo4"
      body: BlockStatement[23,25]
  body[1]: EmptyStatement[25,26]
  body[2]: ExportNamedDeclaration[27,96]
    declaration: VariableDeclaration[34,96] kind="const"
      declarations: VariableDeclarator[40,95]
        id: ArrayPattern[40,89]
          elements: ObjectPattern[41,88]
            properties[0]: Property[43,55] kind="init"
              key: Identifier[43,44] name="a"
              value: ArrayPattern[46,55]
                elements: ObjectPattern[47,54]
                  properties: Property[49,52] shorthand kind="init"
                    key: Identifier[49,52] name="foo"
                    value: Identifier[49,52] name="foo"
            properties[1]: Property[57,86] kind="init"
              key: Identifier[57,58] name="b"
              value: ObjectPattern[60,86]
                properties: Property[62,84] kind="init"
                  key: Identifier[62,66] name="foo2"
                  value: ArrayPattern[68,84]
                    elements: ObjectPattern[69,83]
                      properties: Property[71,81] kind="init"
                        key: Identifier[71,75] name="foo3"
                        value: Identifier[77,81] name="foo4"
        init: Identifier[92,95] name="bar"
```

## parses: errors

```
warning[77,81]:var-redeclaration warning[77,81]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo4' has already been declared (2:50)
```
