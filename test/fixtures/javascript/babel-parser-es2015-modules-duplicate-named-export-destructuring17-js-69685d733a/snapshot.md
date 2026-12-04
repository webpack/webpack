## tokenizes: tokens

```
export[0,6] const[7,12] [[13,14] name[14,17] ,[17,18] ...[19,22] name[22,25] ][25,26] =[27,28] name[29,32] ;[32,33] export[34,40] const[41,46] name[47,50] =[51,52] num[53,54] ;[54,55] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: ExportNamedDeclaration[0,33]
    declaration: VariableDeclaration[7,33] kind="const"
      declarations: VariableDeclarator[13,32]
        id: ArrayPattern[13,26]
          elements[0]: Identifier[14,17] name="foo"
          elements[1]: RestElement[19,25]
            argument: Identifier[22,25] name="bar"
        init: Identifier[29,32] name="baz"
  body[1]: ExportNamedDeclaration[34,55]
    declaration: VariableDeclaration[41,55] kind="const"
      declarations: VariableDeclarator[47,54]
        id: Identifier[47,50] name="bar"
        init: Literal[53,54] value=1 raw="1"
```

## parses: errors

```
warning[47,50]:var-redeclaration warning[47,50]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'bar' has already been declared (2:13)
```
