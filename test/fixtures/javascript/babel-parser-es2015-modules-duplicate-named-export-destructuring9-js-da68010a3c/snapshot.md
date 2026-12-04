## tokenizes: tokens

```
export[0,6] class[7,12] name[13,16] {[17,18] }[18,19] ;[19,20] export[21,27] const[28,33] [[34,35] name[35,38] ][38,39] =[40,41] name[42,45] ;[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: ExportNamedDeclaration[0,19]
    declaration: ClassDeclaration[7,19]
      id: Identifier[13,16] name="Foo"
      body: ClassBody[17,19]
  body[1]: EmptyStatement[19,20]
  body[2]: ExportNamedDeclaration[21,46]
    declaration: VariableDeclaration[28,46] kind="const"
      declarations: VariableDeclarator[34,45]
        id: ArrayPattern[34,39]
          elements: Identifier[35,38] name="Foo"
        init: Identifier[42,45] name="bar"
```

## parses: errors

```
warning[35,38]:var-redeclaration warning[35,38]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'Foo' has already been declared (2:14)
```
