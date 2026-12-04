## tokenizes: tokens

```
export[0,6] const[7,12] {[13,14] name[15,18] ,[18,19] ...[20,23] name[23,26] }[27,28] =[29,30] name[31,34] ;[34,35] export[36,42] const[43,48] name[49,52] =[53,54] num[55,56] ;[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body[0]: ExportNamedDeclaration[0,35]
    declaration: VariableDeclaration[7,35] kind="const"
      declarations: VariableDeclarator[13,34]
        id: ObjectPattern[13,28]
          properties[0]: Property[15,18] shorthand kind="init"
            key: Identifier[15,18] name="foo"
            value: Identifier[15,18] name="foo"
          properties[1]: RestElement[20,26]
            argument: Identifier[23,26] name="bar"
        init: Identifier[31,34] name="baz"
  body[1]: ExportNamedDeclaration[36,57]
    declaration: VariableDeclaration[43,57] kind="const"
      declarations: VariableDeclarator[49,56]
        id: Identifier[49,52] name="bar"
        init: Literal[55,56] value=1 raw="1"
```

## parses: errors

```
warning[49,52]:var-redeclaration warning[49,52]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'bar' has already been declared (2:13)
```
