## tokenizes: tokens

```
export[7,13] const[14,19] {[20,21] name[22,23] ,[23,24] name[25,26] }[27,28] =[29,30] name[31,34] ;[34,35] export[43,49] {[50,51] name[52,54] }[55,56] ;[56,57] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: ExportNamedDeclaration[7,35]
    declaration: VariableDeclaration[14,35] kind="const"
      declarations: VariableDeclarator[20,34]
        id: ObjectPattern[20,28]
          properties[0]: Property[22,23] shorthand kind="init"
            key: Identifier[22,23] name="a"
            value: Identifier[22,23] name="a"
          properties[1]: Property[25,26] shorthand kind="init"
            key: Identifier[25,26] name="b"
            value: Identifier[25,26] name="b"
        init: Identifier[31,34] name="foo"
  body[1]: ExportNamedDeclaration[43,57]
    specifiers: ExportSpecifier[52,54]
      local: Identifier[52,54] name="ok"
      exported: Identifier[52,54] name="ok"
```

## parses: errors

```
warning[52,54]:module-export-undefined
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Export 'ok' is not defined (4:15)
```
