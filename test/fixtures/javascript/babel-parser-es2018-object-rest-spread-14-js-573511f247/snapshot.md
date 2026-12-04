## tokenizes: tokens

```
export[0,6] const[7,12] name[13,16] =[17,18] num[19,20] ;[20,21] export[22,28] const[29,34] [[35,36] name[36,39] ,[39,40] {[41,42] name[43,46] ,[46,47] ...[48,51] name[51,54] }[55,56] ][56,57] =[58,59] name[60,63] ;[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: ExportNamedDeclaration[0,21]
    declaration: VariableDeclaration[7,21] kind="const"
      declarations: VariableDeclarator[13,20]
        id: Identifier[13,16] name="foo"
        init: Literal[19,20] value=1 raw="1"
  body[1]: ExportNamedDeclaration[22,64]
    declaration: VariableDeclaration[29,64] kind="const"
      declarations: VariableDeclarator[35,63]
        id: ArrayPattern[35,57]
          elements[0]: Identifier[36,39] name="bar"
          elements[1]: ObjectPattern[41,56]
            properties[0]: Property[43,46] shorthand kind="init"
              key: Identifier[43,46] name="baz"
              value: Identifier[43,46] name="baz"
            properties[1]: RestElement[48,54]
              argument: Identifier[51,54] name="foo"
        init: Identifier[60,63] name="qux"
```

## parses: errors

```
warning[51,54]:var-redeclaration warning[51,54]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (2:29)
```
