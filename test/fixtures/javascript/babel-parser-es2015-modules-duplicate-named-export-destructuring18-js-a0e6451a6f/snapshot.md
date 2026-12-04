## tokenizes: tokens

```
export[0,6] const[7,12] name[13,16] =[17,18] num[19,20] ;[20,21] export[22,28] const[29,34] [[35,36] name[36,39] ,[39,40] [[41,42] name[42,45] ,[45,46] ...[47,50] name[50,53] ][53,54] ][54,55] =[56,57] name[58,61] ;[61,62] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body[0]: ExportNamedDeclaration[0,21]
    declaration: VariableDeclaration[7,21] kind="const"
      declarations: VariableDeclarator[13,20]
        id: Identifier[13,16] name="foo"
        init: Literal[19,20] value=1 raw="1"
  body[1]: ExportNamedDeclaration[22,62]
    declaration: VariableDeclaration[29,62] kind="const"
      declarations: VariableDeclarator[35,61]
        id: ArrayPattern[35,55]
          elements[0]: Identifier[36,39] name="bar"
          elements[1]: ArrayPattern[41,54]
            elements[0]: Identifier[42,45] name="baz"
            elements[1]: RestElement[47,53]
              argument: Identifier[50,53] name="foo"
        init: Identifier[58,61] name="qux"
```

## parses: errors

```
warning[50,53]:var-redeclaration warning[50,53]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:28)
```
