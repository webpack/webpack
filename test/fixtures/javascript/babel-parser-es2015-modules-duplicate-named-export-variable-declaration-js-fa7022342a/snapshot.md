## tokenizes: tokens

```
export[0,6] {[7,8] name[9,12] }[13,14] ;[14,15] export[16,22] const[23,28] name[29,32] =[33,34] name[35,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExportNamedDeclaration[0,15]
    specifiers: ExportSpecifier[9,12]
      local: Identifier[9,12] name="foo"
      exported: Identifier[9,12] name="foo"
  body[1]: ExportNamedDeclaration[16,39]
    declaration: VariableDeclaration[23,39] kind="const"
      declarations: VariableDeclarator[29,38]
        id: Identifier[29,32] name="foo"
        init: Identifier[35,38] name="bar"
```

## parses: errors

```
warning[29,32]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'foo' (2:13)
```
