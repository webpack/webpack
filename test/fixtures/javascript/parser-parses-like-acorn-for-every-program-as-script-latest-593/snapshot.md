## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] name[11,13] name[14,15] ,[15,16] name[17,18] name[19,21] name[22,23] ,[23,24] }[25,26] ;[26,27] var[28,31] name[32,33] ,[33,34] name[35,36] ;[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: ExportNamedDeclaration[0,27]
    specifiers[0]: ExportSpecifier[9,15]
      local: Identifier[9,10] name="a"
      exported: Identifier[14,15] name="b"
    specifiers[1]: ExportSpecifier[17,23]
      local: Identifier[17,18] name="c"
      exported: Identifier[22,23] name="d"
  body[1]: VariableDeclaration[28,37] kind="var"
    declarations[0]: VariableDeclarator[32,33]
      id: Identifier[32,33] name="a"
    declarations[1]: VariableDeclarator[35,36]
      id: Identifier[35,36] name="c"
```

## prints {"mode":"beautify"}: code

```
export { a as b, c as d };
var a, c;
```

## prints {"mode":"minify"}: code

```
export{a as b,c as d};var a,c;
```

## prints {"mode":"copy"}: code

```
export { a as b, c as d, }; var a, c;
```
