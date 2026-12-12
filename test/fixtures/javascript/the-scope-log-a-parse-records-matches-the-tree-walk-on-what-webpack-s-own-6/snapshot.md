## tokenizes: tokens

```
name[0,3] name[4,5] ,[5,6] name[7,8] ;[8,9] export[10,16] {[17,18] name[19,20] ,[20,21] name[22,23] name[24,26] name[27,28] }[29,30] ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="let"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclarator[7,8]
      id: Identifier[7,8] name="b"
  body[1]: ExportNamedDeclaration[10,31]
    specifiers[0]: ExportSpecifier[19,20]
      local: Identifier[19,20] name="a"
      exported: Identifier[19,20] name="a"
    specifiers[1]: ExportSpecifier[22,28]
      local: Identifier[22,23] name="b"
      exported: Identifier[27,28] name="c"
```

## prints {"mode":"beautify"}: code

```
let a, b;
export { a, b as c };
```

## prints {"mode":"minify"}: code

```
let a,b;export{a,b as c};
```

## prints {"mode":"copy"}: code

```
let a, b; export { a, b as c };
```
