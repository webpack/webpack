## tokenizes: tokens

```
export[0,6] const[7,12] name[13,16] =[17,18] num[19,20] ;[20,21] export[22,28] const[29,34] {[35,36] name[37,40] ,[40,41] ...[42,45] name[45,48] }[49,50] =[51,52] name[53,56] ;[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body[0]: ExportNamedDeclaration[0,21]
    declaration: VariableDeclaration[7,21] kind="const"
      declarations: VariableDeclarator[13,20]
        id: Identifier[13,16] name="foo"
        init: Literal[19,20] value=1 raw="1"
  body[1]: ExportNamedDeclaration[22,57]
    declaration: VariableDeclaration[29,57] kind="const"
      declarations: VariableDeclarator[35,56]
        id: ObjectPattern[35,50]
          properties[0]: Property[37,40] shorthand kind="init"
            key: Identifier[37,40] name="bar"
            value: Identifier[37,40] name="bar"
          properties[1]: RestElement[42,48]
            argument: Identifier[45,48] name="foo"
        init: Identifier[53,56] name="baz"
```

## parses: errors

```
warning[45,48]:var-redeclaration warning[45,48]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:23)
```
