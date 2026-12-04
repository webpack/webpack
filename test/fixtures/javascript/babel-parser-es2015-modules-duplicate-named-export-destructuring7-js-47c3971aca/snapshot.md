## tokenizes: tokens

```
export[0,6] const[7,12] [[13,14] name[14,17] ][17,18] =[19,20] name[21,24] ;[24,25] export[26,32] const[33,38] {[39,40] name[41,44] }[45,46] =[47,48] name[49,53] ;[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: ExportNamedDeclaration[0,25]
    declaration: VariableDeclaration[7,25] kind="const"
      declarations: VariableDeclarator[13,24]
        id: ArrayPattern[13,18]
          elements: Identifier[14,17] name="foo"
        init: Identifier[21,24] name="bar"
  body[1]: ExportNamedDeclaration[26,54]
    declaration: VariableDeclaration[33,54] kind="const"
      declarations: VariableDeclarator[39,53]
        id: ObjectPattern[39,46]
          properties: Property[41,44] shorthand kind="init"
            key: Identifier[41,44] name="foo"
            value: Identifier[41,44] name="foo"
        init: Identifier[49,53] name="bar2"
```

## parses: errors

```
warning[41,44]:var-redeclaration warning[41,44]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:15)
```
