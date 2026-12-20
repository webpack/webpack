## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] ,[9,10] name[11,12] =[13,14] num[15,16] ;[16,17] export[18,24] {[25,26] name[27,28] ,[28,29] name[30,31] }[32,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="let"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
    declarations[1]: VariableDeclarator[11,16]
      id: Identifier[11,12] name="b"
      init: Literal[15,16] value=2 raw="2"
  body[1]: ExportNamedDeclaration[18,34]
    specifiers[0]: ExportSpecifier[27,28]
      local: Identifier[27,28] name="a"
      exported: Identifier[27,28] name="a"
    specifiers[1]: ExportSpecifier[30,31]
      local: Identifier[30,31] name="b"
      exported: Identifier[30,31] name="b"
```

## prints {"mode":"beautify"}: code

```
let a = 1, b = 2;
export { a, b };
```

## prints {"mode":"minify"}: code

```
let a=1,b=2;export{a,b};
```

## prints {"mode":"copy"}: code

```
let a = 1, b = 2;
export { a, b };

```
