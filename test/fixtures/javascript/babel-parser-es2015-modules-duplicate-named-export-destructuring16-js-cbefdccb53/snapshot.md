## tokenizes: tokens

```
export[0,6] const[7,12] name[13,16] =[17,18] num[19,20] ;[20,21] export[22,28] const[29,34] [[35,36] name[36,39] ,[39,40] ...[41,44] name[44,47] ][47,48] =[49,50] name[51,54] ;[54,55] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: ExportNamedDeclaration[0,21]
    declaration: VariableDeclaration[7,21] kind="const"
      declarations: VariableDeclarator[13,20]
        id: Identifier[13,16] name="foo"
        init: Literal[19,20] value=1 raw="1"
  body[1]: ExportNamedDeclaration[22,55]
    declaration: VariableDeclaration[29,55] kind="const"
      declarations: VariableDeclarator[35,54]
        id: ArrayPattern[35,48]
          elements[0]: Identifier[36,39] name="bar"
          elements[1]: RestElement[41,47]
            argument: Identifier[44,47] name="foo"
        init: Identifier[51,54] name="baz"
```

## parses: errors

```
warning[44,47]:var-redeclaration warning[44,47]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:22)
```
