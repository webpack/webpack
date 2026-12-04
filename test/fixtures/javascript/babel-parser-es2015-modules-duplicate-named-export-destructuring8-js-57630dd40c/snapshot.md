## tokenizes: tokens

```
export[0,6] class[7,12] name[13,16] {[17,18] }[18,19] ;[19,20] export[21,27] const[28,33] {[34,35] name[36,39] }[40,41] =[42,43] name[44,47] ;[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: ExportNamedDeclaration[0,19]
    declaration: ClassDeclaration[7,19]
      id: Identifier[13,16] name="Foo"
      body: ClassBody[17,19]
  body[1]: EmptyStatement[19,20]
  body[2]: ExportNamedDeclaration[21,48]
    declaration: VariableDeclaration[28,48] kind="const"
      declarations: VariableDeclarator[34,47]
        id: ObjectPattern[34,41]
          properties: Property[36,39] shorthand kind="init"
            key: Identifier[36,39] name="Foo"
            value: Identifier[36,39] name="Foo"
        init: Identifier[44,47] name="bar"
```

## parses: errors

```
warning[36,39]:var-redeclaration warning[36,39]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'Foo' has already been declared (2:15)
```
