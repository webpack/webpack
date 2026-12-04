## tokenizes: tokens

```
export[0,6] const[7,12] {[13,14] name[15,18] :[18,19] name[20,24] }[25,26] =[27,28] name[29,32] ;[32,33] export[34,40] const[41,46] name[47,51] =[52,53] num[54,55] ;[55,56] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body[0]: ExportNamedDeclaration[0,33]
    declaration: VariableDeclaration[7,33] kind="const"
      declarations: VariableDeclarator[13,32]
        id: ObjectPattern[13,26]
          properties: Property[15,24] kind="init"
            key: Identifier[15,18] name="foo"
            value: Identifier[20,24] name="foo2"
        init: Identifier[29,32] name="bar"
  body[1]: ExportNamedDeclaration[34,56]
    declaration: VariableDeclaration[41,56] kind="const"
      declarations: VariableDeclarator[47,55]
        id: Identifier[47,51] name="foo2"
        init: Literal[54,55] value=1 raw="1"
```

## parses: errors

```
warning[47,51]:var-redeclaration warning[47,51]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo2' has already been declared (2:13)
```
