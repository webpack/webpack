## tokenizes: tokens

```
export[0,6] const[7,12] {[13,14] name[15,18] }[19,20] =[21,22] name[23,26] ;[26,27] export[28,34] const[35,40] [[41,42] name[42,45] ][45,46] =[47,48] name[49,53] ;[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: ExportNamedDeclaration[0,27]
    declaration: VariableDeclaration[7,27] kind="const"
      declarations: VariableDeclarator[13,26]
        id: ObjectPattern[13,20]
          properties: Property[15,18] shorthand kind="init"
            key: Identifier[15,18] name="foo"
            value: Identifier[15,18] name="foo"
        init: Identifier[23,26] name="bar"
  body[1]: ExportNamedDeclaration[28,54]
    declaration: VariableDeclaration[35,54] kind="const"
      declarations: VariableDeclarator[41,53]
        id: ArrayPattern[41,46]
          elements: Identifier[42,45] name="foo"
        init: Identifier[49,53] name="bar2"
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
throws: Identifier 'foo' has already been declared (2:14)
```
