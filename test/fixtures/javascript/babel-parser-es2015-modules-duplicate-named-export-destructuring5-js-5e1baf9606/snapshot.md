## tokenizes: tokens

```
export[0,6] const[7,12] [[13,14] name[14,17] ][17,18] =[19,20] name[21,24] ;[24,25] export[26,32] function[33,41] name[42,45] ([45,46] )[46,47] {[48,49] }[49,50] ;[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body[0]: ExportNamedDeclaration[0,25]
    declaration: VariableDeclaration[7,25] kind="const"
      declarations: VariableDeclarator[13,24]
        id: ArrayPattern[13,18]
          elements: Identifier[14,17] name="foo"
        init: Identifier[21,24] name="bar"
  body[1]: ExportNamedDeclaration[26,50]
    declaration: FunctionDeclaration[33,50]
      id: Identifier[42,45] name="foo"
      body: BlockStatement[48,50]
  body[2]: EmptyStatement[50,51]
```

## parses: errors

```
warning[42,45]:var-redeclaration warning[42,45]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:16)
```
